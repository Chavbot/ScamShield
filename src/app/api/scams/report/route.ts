import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Report from '@/models/Report';
import ScamAccount from '@/models/ScamAccount';
import User from '@/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { calculateReputationWeight } from '@/utils/reputation';

export async function POST(request: NextRequest) {
  try {
    const { platform, scamType, accountUsername, description, evidenceUrls, reporterEmail, userId } = await request.json();

    if (!platform || !scamType || !accountUsername || !description) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    await connectDB();

    // Calculate reporter weight
    let weight = 1;
    let reporterReputation = 0;

    if (userId) {
      const user = await User.findById(userId);
      if (user) {
        const weightInfo = calculateReputationWeight({
          reputation: user.reputation,
          reportsSubmitted: user.reportsSubmitted,
          reportsVerified: user.reportsVerified,
          isEmailVerified: user.isEmailVerified,
          isPhoneVerified: user.isPhoneVerified,
          isModerator: user.isModerator,
        });
        weight = weightInfo.weight;

        await User.findByIdAndUpdate(userId, {
          $inc: { reportsSubmitted: 1, reputation: 2 },
        });
      }
    }

    // Auto-set evidence expiry (90 days)
    const evidenceExpiresAt = new Date();
    evidenceExpiresAt.setDate(evidenceExpiresAt.getDate() + 90);

    const report = await Report.create({
      userId: userId || undefined,
      platform,
      scamType,
      accountUsername,
      description,
      evidenceUrls: evidenceUrls || [],
      evidenceEncrypted: false,
      evidenceExpiresAt,
      reporterEmail: reporterEmail || undefined,
      reporterReputation,
      status: 'pending',
      riskScore: 0,
      weight,
      reportsCount: 1,
      verifiedBy: [],
      crossPlatformMatches: [],
    });

    // Update or create scam account
    await ScamAccount.findOneAndUpdate(
      { username: accountUsername.toLowerCase(), platform },
      {
        $set: {
          username: accountUsername.toLowerCase(),
          platform,
        },
        $inc: { reportCount: 1 },
        $push: { redFlags: description.substring(0, 200) },
      },
      { upsert: true }
    );

    return NextResponse.json({
      report,
      message: 'Report submitted successfully. Our team will review it within 24-48 hours.',
      appealUrl: userId ? `/appeal?report=${report._id}` : undefined,
    }, { status: 201 });
  } catch (error) {
    console.error('Create report error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
