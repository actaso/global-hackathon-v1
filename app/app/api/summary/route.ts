import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateTrafficEvent, generateLeaderboard, generateStatistics } from '@/utils/mockData';

export async function GET() {
  try {
    const db = await getDatabase();
    
    // If no database, use mock data
    if (!db) {
      console.log('Using mock summary data');
      const mockEvents = Array.from({ length: 10 }, () => generateTrafficEvent());
      const mockDrivers = generateLeaderboard(10);
      const mockStatistics = generateStatistics();

      return NextResponse.json({
        recentEvents: mockEvents,
        topDrivers: mockDrivers,
        statistics: mockStatistics,
      });
    }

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
      .findOne({ _id: 'overall' } as any);

    // Use mock data for any missing data
    const summary = {
      recentEvents: recentEvents.length > 0 ? recentEvents : Array.from({ length: 10 }, () => generateTrafficEvent()),
      topDrivers: topDrivers.length > 0 ? topDrivers : generateLeaderboard(10),
      statistics: statistics || generateStatistics(),
    };

    return NextResponse.json(summary);
  } catch (error) {
    console.error('Error fetching summary:', error);
    // Return mock data on error
    const mockEvents = Array.from({ length: 10 }, () => generateTrafficEvent());
    const mockDrivers = generateLeaderboard(10);
    const mockStatistics = generateStatistics();

    return NextResponse.json({
      recentEvents: mockEvents,
      topDrivers: mockDrivers,
      statistics: mockStatistics,
    });
  }
}

