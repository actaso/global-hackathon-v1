import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();

    // Fetch recent events
    const recentEvents = await db
      .collection('traffic_events')
      .find({})
      .sort({ timestamp: -1 })
      .limit(10)
      .toArray();

    // Fetch top drivers
    const topDrivers = await db
      .collection('leaderboard')
      .find({})
      .sort({ rank: 1 })
      .limit(10)
      .toArray();

    // Fetch statistics
    const statistics = await db
      .collection('statistics')
      .findOne({ _id: 'overall' });

    const summary = {
      recentEvents,
      topDrivers,
      statistics: statistics || {},
    };

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Error fetching summary:', error);
    return NextResponse.json(
      { error: 'Failed to fetch summary' },
      { status: 500 }
    );
  }
}

