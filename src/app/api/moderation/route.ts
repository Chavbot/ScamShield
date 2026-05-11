import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import User from '@/models/User';
import Report from '@/models/Report';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById((session.user as { id: string }).id);
    if (!user?.isModerator) {
      return NextResponse.json({ message: 'Moderator access required' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'pending';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const query: Record<string, unknown> = {};
    if (status === 'pending') {
      query.status = { $in: ['pending', 'appealed'] };
    } else {
      query.status = status;
    }

    const reports = await Report.find(query)
      .sort({ weight: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('userId', 'username reputation')
      .lean();

    const total = await Report.countDocuments(query);

    return NextResponse.json({
      reports,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      moderator: {
        id: user._id,
        username: user.username,
        role: user.moderatorRole,
      },
    });
  } catch (error) {
    console.error('Moderation queue error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const user = await User.findById((session.user as { id: string }).id);
    if (!user?.isModerator) {
      return NextResponse.json({ message: 'Moderator access required' }, { status: 403 });
    }

    const { reportId, status, moderatorNotes } = await request.json();
    if (!reportId || !status) {
      return NextResponse.json({ message: 'Report ID and status required' }, { status: 400 });
    }

    const validStatuses = ['verified', 'spam', 'resolved'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ message: 'Invalid status' }, { status: 400 });
    }

    const report = await Report.findByIdAndUpdate(
      reportId,
      {
        status,
        $addToSet: { verifiedBy: user._id },
      },
      { new: true }
    );

    if (!report) {
      return NextResponse.json({ message: 'Report not found' }, { status: 404 });
    }

    // Update reporter reputation
    if (report.userId) {
      const repChange = status === 'verified' ? 10 : status === 'spam' ? -20 : 0;
      await User.findByIdAndUpdate(report.userId, {
        $inc: {
          reputation: repChange,
          reportsVerified: status === 'verified' ? 1 : 0,
        },
      });
    }

    return NextResponse.json({
      report,
      message: status === 'verified'
        ? 'Report verified and published'
        : status === 'spam'
        ? 'Report marked as spam'
        : 'Report resolved',
    });
  } catch (error) {
    console.error('Moderation update error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
