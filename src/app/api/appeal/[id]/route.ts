export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Appeal from '@/models/Appeal';
import Report from '@/models/Report';
import ScamAccount from '@/models/ScamAccount';
import User from '@/models/User';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const appeal = await Appeal.findById(params.id)
      .populate('reportId')
      .populate('reviewedBy', 'username')
      .lean();

    if (!appeal) {
      return NextResponse.json({ message: 'Appeal not found' }, { status: 404 });
    }

    return NextResponse.json({ appeal });
  } catch (error) {
    console.error('Get appeal error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    // Check if user is moderator
    const user = await User.findById((session.user as { id: string }).id);
    if (!user?.isModerator) {
      return NextResponse.json({ message: 'Only moderators can review appeals' }, { status: 403 });
    }

    const { status, moderatorNotes } = await request.json();
    if (!status || !['approved', 'rejected'].includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    const appeal = await Appeal.findById(params.id);
    if (!appeal) {
      return NextResponse.json({ message: 'Appeal not found' }, { status: 404 });
    }

    // Update appeal
    appeal.status = status;
    appeal.moderatorNotes = moderatorNotes;
    appeal.reviewedBy = user._id;
    appeal.reviewedAt = new Date();
    await appeal.save();

    // Update report status
    await Report.findByIdAndUpdate(appeal.reportId, {
      status: status === 'approved' ? 'resolved' : 'verified',
    });

    // Update scam account
    if (status === 'approved') {
      await ScamAccount.findOneAndUpdate(
        {
          username: appeal.accountUsername.toLowerCase(),
          platform: appeal.platform,
        },
        {
          isAppealed: false,
          appealStatus: 'approved',
          riskLevel: 'low',
          riskScore: Math.max(0, (await ScamAccount.findOne({
            username: appeal.accountUsername.toLowerCase(),
            platform: appeal.platform,
          }))?.riskScore || 0 - 30),
        }
      );
    } else {
      await ScamAccount.findOneAndUpdate(
        {
          username: appeal.accountUsername.toLowerCase(),
          platform: appeal.platform,
        },
        { appealStatus: 'rejected' }
      );
    }

    return NextResponse.json({
      appeal,
      message: status === 'approved'
        ? 'Appeal approved. Account has been delisted.'
        : 'Appeal rejected. Report stands as verified.',
    });
  } catch (error) {
    console.error('Review appeal error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
