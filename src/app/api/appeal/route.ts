import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Appeal from '@/models/Appeal';
import Report from '@/models/Report';
import ScamAccount from '@/models/ScamAccount';

export async function POST(request: NextRequest) {
  try {
    const { reportId, accountUsername, platform, appellantEmail, reason, evidenceUrls } = await request.json();

    if (!reportId || !accountUsername || !platform || !appellantEmail || !reason) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    await connectDB();

    // Check existing appeal for this report
    const existingAppeal = await Appeal.findOne({ reportId, status: { $ne: 'rejected' } });
    if (existingAppeal) {
      return NextResponse.json(
        { message: 'An appeal is already pending for this report' },
        { status: 409 }
      );
    }

    // Create appeal
    const appeal = await Appeal.create({
      reportId,
      accountUsername,
      platform,
      appellantEmail,
      reason,
      evidenceUrls: evidenceUrls || [],
      status: 'pending',
    });

    // Update report status
    await Report.findByIdAndUpdate(reportId, {
      status: 'appealed',
      appealId: appeal._id,
    });

    // Update scam account
    await ScamAccount.findOneAndUpdate(
      { username: accountUsername.toLowerCase(), platform },
      { isAppealed: true, appealStatus: 'pending' }
    );

    return NextResponse.json({
      appeal,
      message: 'Appeal submitted successfully. Our team will review within 48 hours.',
    }, { status: 201 });
  } catch (error) {
    console.error('Appeal error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');
    const email = searchParams.get('email');
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const query: Record<string, unknown> = {};
    if (username) query.accountUsername = { $regex: username, $options: 'i' };
    if (email) query.appellantEmail = email;
    if (status) query.status = status;

    await connectDB();

    const skip = (page - 1) * limit;
    const appeals = await Appeal.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('reportId')
      .lean();

    const total = await Appeal.countDocuments(query);

    return NextResponse.json({
      appeals,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error('Get appeals error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
