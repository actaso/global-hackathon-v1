import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();
    const events = await db
      .collection('traffic_events')
      .find({})
      .sort({ timestamp: -1 })
      .limit(10)
      .toArray();

    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching latest events:', error);
    return NextResponse.json(
      { error: 'Failed to fetch latest events' },
      { status: 500 }
    );
  }
}

