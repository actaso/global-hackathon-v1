import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateTrafficEvent } from '@/utils/mockData';

export async function GET() {
  try {
    const db = await getDatabase();
    
    // If no database, use mock data
    if (!db) {
      console.log('Using mock latest events data');
      const mockEvents = Array.from({ length: 10 }, () => generateTrafficEvent());
      return NextResponse.json(mockEvents);
    }

    const events = await db
      .collection('traffic_events')
      .find({})
      .sort({ timestamp: -1 })
      .limit(10)
      .toArray();

    // If no data in DB, return mock data
    if (!events || events.length === 0) {
      console.log('No latest events data in DB, using mock data');
      const mockEvents = Array.from({ length: 10 }, () => generateTrafficEvent());
      return NextResponse.json(mockEvents);
    }

    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching latest events:', error);
    // Return mock data on error
    const mockEvents = Array.from({ length: 10 }, () => generateTrafficEvent());
    return NextResponse.json(mockEvents);
  }
}

