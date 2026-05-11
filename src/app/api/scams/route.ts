import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import ScamAccount from '@/models/ScamAccount';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q');
    const platform = searchParams.get('platform');
    const riskLevel = searchParams.get('riskLevel');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    const query: Record<string, unknown> = {};

    if (q) {
      query.$or = [
        { username: { $regex: q, $options: 'i' } },
        { notes: { $regex: q, $options: 'i' } },
      ];
    }

    if (platform) query.platform = platform;
    if (riskLevel) query.riskLevel = riskLevel;

    await connectDB();

    const skip = (page - 1) * limit;
    const accounts = await ScamAccount.find(query)
      .sort({ reportCount: -1, riskScore: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await ScamAccount.countDocuments(query);

    return NextResponse.json({
      accounts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Search scams error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, platform, riskLevel, riskScore, redFlags } = body;

    if (!username || !platform) {
      return NextResponse.json(
        { message: 'Username and platform are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const account = await ScamAccount.findOneAndUpdate(
      { username: username.toLowerCase(), platform },
      {
        $set: {
          username: username.toLowerCase(),
          platform,
          riskLevel: riskLevel || 'medium',
          riskScore: riskScore || 0,
          redFlags: redFlags || [],
          lastAnalyzed: new Date(),
        },
        $inc: { reportCount: 1 },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ account }, { status: 201 });
  } catch (error) {
    console.error('Create scam account error:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
