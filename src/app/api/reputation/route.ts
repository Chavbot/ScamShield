import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Report from '@/models/Report';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { calculateReputationWeight, calculateReputationChange } from '@/utils/reputation';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById((session.user as { id: string }).id);
    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const weightInfo = calculateReputationWeight({
      reputation: user.reputation,
      reportsSubmitted: user.reportsSubmitted,
      reportsVerified: user.reportsVerified,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      isModerator: user.isModerator,
    });

    return NextResponse.json({
      reputation: user.reputation,
      reportsSubmitted: user.reportsSubmitted,
      reportsVerified: user.reportsVerified,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      weight: weightInfo.weight,
      trustLevel: weightInfo.trustLevel,
      weightReason: weightInfo.reason,
    });
  } catch (error) {
    console.error('Reputation error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { reportId, action } = await request.json();
    if (!reportId || !['verified', 'spam'].includes(action)) {
      return NextResponse.json({ message: 'Invalid request' }, { status: 400 });
    }

    await connectDB();

    const user = await User.findById((session.user as { id: string }).id);
    if (!user) throw new Error('User not found');

    const report = await Report.findById(reportId);
    if (!report) {
      return NextResponse.json({ message: 'Report not found' }, { status: 404 });
    }

    // Calculate reputation change
    const weightInfo = calculateReputationWeight(user);
    const repChange = calculateReputationChange(weightInfo.weight, action === 'verified', action === 'spam');

    // Update user reputation
    user.reputation += repChange;
    user.reportsSubmitted += 1;
    if (action === 'verified') {
      user.reportsVerified += 1;
      report.verifiedBy.push(user._id);

      // Check if report should be marked as verified
      if (report.verifiedBy.length >= 3) {
        report.status = 'verified';
      } else {
        report.status = 'under_review';
      }
    } else {
      report.status = 'spam';
    }

    await user.save();
    await report.save();

    return NextResponse.json({
      reputation: user.reputation,
      repChange,
      reportStatus: report.status,
      verifiedBy: report.verifiedBy.length,
      message: action === 'verified'
        ? 'Report verified. Your reputation increased.'
        : 'Report marked as spam. Your reputation decreased.',
    });
  } catch (error) {
    console.error('Verify report error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
