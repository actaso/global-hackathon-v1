import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateTrafficEvent } from '@/utils/mockData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');
    const skip = parseInt(searchParams.get('skip') || '0');

    const db = await getDatabase();
    
    // If no database, use mock data
    if (!db) {
      console.log('Using mock events data');
      const mockEvents = Array.from({ length: Math.min(limit, 50) }, () => generateTrafficEvent());
      return NextResponse.json(mockEvents);
    }

    const events = await db
      .collection('traffic_events')
      .find({})
      .sort({ timestamp: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    // If no data in DB, return mock data
    if (!events || events.length === 0) {
      console.log('No events data in DB, using mock data');
      const mockEvents = Array.from({ length: Math.min(limit, 50) }, () => generateTrafficEvent());
      return NextResponse.json(mockEvents);
    }

    return NextResponse.json(events);
  } catch (error) {
    console.error('Error fetching events:', error);
    // Return mock data on error
    const mockEvents = Array.from({ length: 50 }, () => generateTrafficEvent());
    return NextResponse.json(mockEvents);
  }
}

