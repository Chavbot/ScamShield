import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import DeveloperKey from '@/models/DeveloperKey';
import ScamAccount from '@/models/ScamAccount';
import Report from '@/models/Report';
import { calculateRiskScore } from '@/utils/scamAnalyzer';
import { analyzeBehavioralPatterns } from '@/utils/behavioralAnalyzer';

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get('x-api-key');
    if (!apiKey) {
      return NextResponse.json({ message: 'API key required' }, { status: 401 });
    }

    await connectDB();

    // Validate API key
    const keyDoc = await DeveloperKey.findOne({ key: apiKey, isActive: true });
    if (!keyDoc) {
      return NextResponse.json({ message: 'Invalid or inactive API key' }, { status: 401 });
    }

    if (new Date() > keyDoc.expiresAt) {
      return NextResponse.json({ message: 'API key expired' }, { status: 401 });
    }

    // Rate limiting
    keyDoc.requestsUsed += 1;
    if (keyDoc.requestsUsed > keyDoc.requestsPerDay) {
      return NextResponse.json({ message: 'Daily rate limit exceeded' }, { status: 429 });
    }

    // Reset daily counter if new day
    const today = new Date().toDateString();
    const lastReset = keyDoc.updatedAt.toDateString();
    if (today !== lastReset) {
      keyDoc.requestsUsed = 1;
    }

    await keyDoc.save();

    const { platform, username, createdDate, followerCount, followingCount, hasProfilePhoto, hasBio } = await request.json();

    if (!platform || !username) {
      return NextResponse.json({ message: 'Platform and username required' }, { status: 400 });
    }

    // Quick analysis for API
    const accountAgeDays = createdDate
      ? Math.floor((Date.now() - new Date(createdDate).getTime()) / (1000 * 60 * 60 * 24))
      : undefined;

    const behavioral = analyzeBehavioralPatterns({
      followers: followerCount,
      following: followingCount,
      accountAgeDays,
      hasProfilePhoto: hasProfilePhoto === true,
      hasBio: hasBio === true,
      usernamePattern: username,
    });

    const manual = calculateRiskScore({
      platform,
      username,
      createdDate: createdDate || undefined,
      followerCount: followerCount ? Number(followerCount) : undefined,
      redFlags: [],
    });

    const combinedScore = Math.round(behavioral.autoScore * 0.6 + manual.riskScore * 0.4);

    // Check database
    const existingReports = await Report.countDocuments({
      accountUsername: { $regex: username, $options: 'i' },
      platform,
      status: { $in: ['verified', 'under_review'] },
    });

    const knownScam = await ScamAccount.findOne({
      username: { $regex: `^${username.replace('@', '')}$`, $options: 'i' },
      platform,
    });

    return NextResponse.json({
      riskScore: combinedScore,
      riskLevel: combinedScore < 25 ? 'Low Risk' : combinedScore < 50 ? 'Medium Risk' : combinedScore < 75 ? 'High Risk' : 'Critical',
      flags: behavioral.flags,
      existingReports,
      knownScammer: !!knownScam,
      inDatabase: !!knownScam,
      platform,
      username,
      timestamp: new Date().toISOString(),
      rateLimit: {
        used: keyDoc.requestsUsed,
        limit: keyDoc.requestsPerDay,
        tier: keyDoc.tier,
      },
    });
  } catch (error) {
    console.error('Developer API analyze error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
