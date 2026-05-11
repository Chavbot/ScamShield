import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import DeveloperKey from '@/models/DeveloperKey';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import crypto from 'crypto';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const keys = await DeveloperKey.find({
      userId: (session.user as { id: string }).id,
    }).sort({ createdAt: -1 }).lean();

    return NextResponse.json({
      keys: keys.map(k => ({
        ...k,
        key: `${k.key.substring(0, 8)}...${k.key.substring(k.key.length - 4)}`,
      })),
    });
  } catch (error) {
    console.error('Get API keys error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const { name, tier } = await request.json();
    if (!name) {
      return NextResponse.json({ message: 'Key name is required' }, { status: 400 });
    }

    const tiers: Record<string, { requestsPerDay: number; daysValid: number }> = {
      free: { requestsPerDay: 100, daysValid: 365 },
      pro: { requestsPerDay: 10000, daysValid: 365 },
      enterprise: { requestsPerDay: 100000, daysValid: 365 },
    };

    const config = tiers[tier || 'free'] || tiers.free;

    await connectDB();

    const key = `ss_${crypto.randomBytes(32).toString('hex')}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + config.daysValid);

    const apiKey = await DeveloperKey.create({
      userId: (session.user as { id: string }).id,
      key,
      name,
      tier: tier || 'free',
      requestsPerDay: config.requestsPerDay,
      requestsUsed: 0,
      isActive: true,
      expiresAt,
    });

    return NextResponse.json({
      key: apiKey.key,
      name: apiKey.name,
      tier: apiKey.tier,
      requestsPerDay: apiKey.requestsPerDay,
      expiresAt: apiKey.expiresAt,
      message: 'API key created. Save it securely - it will not be shown again.',
    }, { status: 201 });
  } catch (error) {
    console.error('Create API key error:', error);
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
    const keyId = searchParams.get('id');

    if (!keyId) {
      return NextResponse.json({ message: 'Key ID required' }, { status: 400 });
    }

    await connectDB();

    await DeveloperKey.findOneAndDelete({
      _id: keyId,
      userId: (session.user as { id: string }).id,
    });

    return NextResponse.json({ message: 'API key revoked' });
  } catch (error) {
    console.error('Revoke API key error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
