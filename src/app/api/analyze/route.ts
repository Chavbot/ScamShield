import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import AnalysisResult from '@/models/AnalysisResult';
import ScamAccount from '@/models/ScamAccount';
import Report from '@/models/Report';
import User from '@/models/User';
import { calculateRiskScore } from '@/utils/scamAnalyzer';
import { analyzeText, analyzeScreenshotMetadata } from '@/utils/nlpAnalyzer';
import { analyzeBehavioralPatterns, checkUrlReputation } from '@/utils/behavioralAnalyzer';
import { findCrossPlatformMatches } from '@/utils/crossPlatform';
import { calculateCommunityRiskScore } from '@/utils/reputation';

export async function POST(request: NextRequest) {
  try {
    const {
      platform,
      username,
      createdDate,
      followerCount,
      followingCount,
      postsCount,
      hasProfilePhoto,
      hasBio,
      engagementRate,
      redFlags,
      screenshotText,
      urls,
      email,
      phone,
      userId,
    } = await request.json();

    if (!platform || !username) {
      return NextResponse.json(
        { message: 'Platform and username are required' },
        { status: 400 }
      );
    }

    await connectDB();

    // 1. Basic manual analysis
    const manualAnalysis = calculateRiskScore({
      platform,
      username,
      createdDate: createdDate || undefined,
      followerCount: followerCount ? Number(followerCount) : undefined,
      redFlags: redFlags || [],
    });

    // 2. NLP analysis of description/screenshot
    const nlpResult = screenshotText ? analyzeText(screenshotText) : null;
    const screenshotAnalysis = screenshotText ? analyzeScreenshotMetadata(screenshotText) : null;

    // 3. Behavioral pattern analysis
    const accountAgeDays = createdDate
      ? Math.floor((Date.now() - new Date(createdDate).getTime()) / (1000 * 60 * 60 * 24))
      : undefined;

    const behavioralAnalysis = analyzeBehavioralPatterns({
      followers: followerCount ? Number(followerCount) : undefined,
      following: followingCount ? Number(followingCount) : undefined,
      postsCount: postsCount ? Number(postsCount) : undefined,
      accountAgeDays,
      hasProfilePhoto: hasProfilePhoto === true,
      hasBio: hasBio === true,
      usernamePattern: username,
      engagementRate: engagementRate ? Number(engagementRate) : undefined,
    });

    // 4. URL reputation check
    let urlResults: Array<{ url: string; safe: boolean; threats: string[] }> = [];
    if (urls && Array.isArray(urls) && urls.length > 0) {
      urlResults = await Promise.all(
        urls.map(async (url: string) => {
          const result = await checkUrlReputation(url);
          return { url, ...result };
        })
      );
    }

    // 5. Check existing reports & scam database
    const existingReports = await Report.find({
      accountUsername: { $regex: new RegExp(username.replace('@', ''), 'i') },
      platform,
      status: { $in: ['pending', 'under_review', 'verified', 'resolved'] },
    }).populate('userId');

    const knownScam = await ScamAccount.findOne({
      username: { $regex: `^${username.replace('@', '')}$`, $options: 'i' },
      platform,
    });

    // 6. Community risk score
    const communityScore = calculateCommunityRiskScore(existingReports);

    // 7. Cross-platform matching
    const crossPlatformMatches = findCrossPlatformMatches(
      username,
      email,
      phone,
      knownScam ? [knownScam] : []
    );

    // 8. Calculate combined risk score (weighted)
    const autoScore = Math.max(
      behavioralAnalysis.autoScore,
      manualAnalysis.riskScore * 0.5
    );
    const communityRiskScore = communityScore.score;
    const nlpRiskScore = nlpResult?.confidence || 0;

    // Combined score with weights
    let combinedScore = Math.round(
      autoScore * 0.35 +
      communityRiskScore * 0.25 +
      manualAnalysis.riskScore * 0.20 +
      nlpRiskScore * 0.10 +
      (urlResults.some(u => !u.safe) ? 10 : 0)
    );
    combinedScore = Math.min(combinedScore, 100);

    // Determine risk level
    let riskLevel: string;
    let recommendation: string;

    if (combinedScore < 25) {
      riskLevel = 'Low Risk';
      recommendation = 'This account appears to be legitimate. However, always exercise caution when interacting with unknown accounts.';
    } else if (combinedScore < 50) {
      riskLevel = 'Medium Risk';
      recommendation = 'Exercise caution with this account. Some warning signs detected. Verify information through official channels.';
    } else if (combinedScore < 75) {
      riskLevel = 'High Risk';
      recommendation = 'High risk detected! We strongly recommend avoiding interaction with this account and reporting it immediately.';
    } else {
      riskLevel = 'Critical';
      recommendation = 'CRITICAL: This account shows strong scam indicators across multiple analysis vectors. Report immediately and block all contact.';
    }

    // 9. Build comprehensive flags list
    const allFlags = [
      ...manualAnalysis.flagsFound,
      ...behavioralAnalysis.flags,
      ...(urlResults.filter(u => !u.safe).flatMap(u => u.threats)),
      ...(nlpResult?.scamDetected ? ['Scam language detected in messages'] : []),
      ...(screenshotAnalysis?.fakeDetected ? ['Fake screenshot detected'] : []),
      ...(crossPlatformMatches.length > 0 ? [`Also reported on ${crossPlatformMatches.length} other platform(s)`] : []),
    ];

    // 10. Save analysis result
    await AnalysisResult.create({
      userId: userId || undefined,
      accountUsername: username,
      platform,
      riskScore: combinedScore,
      riskLevel,
      autoScore,
      communityScore: communityRiskScore,
      behavioralScore: behavioralAnalysis.autoScore,
      redFlagsFound: allFlags,
      flagsCount: allFlags.length,
      analysisData: {
        manualAnalysis,
        nlpResult,
        behavioralAnalysis,
        communityScore,
        screenshotAnalysis,
        urlResults,
        crossPlatformMatches,
      },
    });

    // 11. Update or create scam account entry
    if (combinedScore >= 40 || knownScam) {
      await ScamAccount.findOneAndUpdate(
        { username: username.replace('@', '').toLowerCase(), platform },
        {
          $set: {
            riskLevel: combinedScore >= 75 ? 'critical' : combinedScore >= 50 ? 'high' : combinedScore >= 25 ? 'medium' : 'low',
            riskScore: combinedScore,
            autoRiskScore: autoScore,
            behavioralRiskScore: behavioralAnalysis.autoScore,
            communityRiskScore,
            redFlags: allFlags,
            lastAnalyzed: new Date(),
            crossPlatformAccounts: crossPlatformMatches.map(m => ({
              platform: m.platform,
              username: m.username,
              riskLevel: 'medium',
            })),
          },
          $inc: knownScam ? {} : { reportCount: 1 },
        },
        { upsert: true }
      );
    }

    return NextResponse.json({
      riskScore: combinedScore,
      riskLevel,
      autoScore,
      communityScore: communityRiskScore,
      behavioralScore: behavioralAnalysis.autoScore,
      flagsFound: allFlags,
      flagsCount: allFlags.length,
      recommendation,
      isAppealed: knownScam?.isAppealed || false,
      appealUrl: knownScam?.isAppealed ? `/appeal?username=${encodeURIComponent(username)}&platform=${platform}` : undefined,
      crossPlatformMatches: crossPlatformMatches.map(m => ({
        platform: m.platform,
        username: m.username,
        confidence: m.confidence,
      })),
      nlpAnalysis: nlpResult ? {
        scamDetected: nlpResult.scamDetected,
        confidence: nlpResult.confidence,
        language: nlpResult.language,
        scamType: nlpResult.scamType,
        urgencyScore: nlpResult.urgencyScore,
        financialRisk: nlpResult.financialRisk,
      } : null,
      screenshotAnalysis: screenshotAnalysis ? {
        fakeDetected: screenshotAnalysis.fakeDetected,
        confidence: screenshotAnalysis.confidence,
      } : null,
      urlResults,
    });
  } catch (error) {
    console.error('Analyze error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
