import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Watchlist from '@/models/Watchlist';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const watchlist = await Watchlist.find({
      userId: (session.user as { id: string }).id,
    }).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ watchlist });
  } catch (error) {
    console.error('Get watchlist error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { accountUsername, platform, notifyOnReport, notifyOnStatusChange } = await request.json();

    if (!accountUsername || !platform) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }

    await connectDB();

    const watchlist = await Watchlist.findOneAndUpdate(
      {
        userId: (session.user as { id: string }).id,
        accountUsername: accountUsername.toLowerCase(),
        platform,
      },
      {
        $setOnInsert: {
          userId: (session.user as { id: string }).id,
          accountUsername: accountUsername.toLowerCase(),
          platform,
        },
        $set: {
          notifyOnReport: notifyOnReport !== false,
          notifyOnStatusChange: notifyOnStatusChange !== false,
        },
      },
      { upsert: true, new: true }
    );

    return NextResponse.json({ watchlist, message: 'Added to watchlist' });
  } catch (error) {
    console.error('Add to watchlist error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Watchlist ID required' }, { status: 400 });
    }

    await connectDB();

    await Watchlist.findOneAndDelete({
      _id: id,
      userId: (session.user as { id: string }).id,
    });

    return NextResponse.json({ message: 'Removed from watchlist' });
  } catch (error) {
    console.error('Delete watchlist error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
