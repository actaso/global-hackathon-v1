import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateLeaderboard } from '@/utils/mockData';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '100');

    const db = await getDatabase();
    
    // If no database, use mock data
    if (!db) {
      console.log('Using mock leaderboard data');
      const mockLeaderboard = generateLeaderboard(Math.min(limit, 15));
      return NextResponse.json(mockLeaderboard);
    }

    const leaderboard = await db
      .collection('leaderboard')
      .find({})
      .sort({ rank: 1 })
      .limit(limit)
      .toArray();

    // If no data in DB, return mock data
    if (!leaderboard || leaderboard.length === 0) {
      console.log('No leaderboard data in DB, using mock data');
      const mockLeaderboard = generateLeaderboard(Math.min(limit, 15));
      return NextResponse.json(mockLeaderboard);
    }

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    // Return mock data on error
    const mockLeaderboard = generateLeaderboard(15);
    return NextResponse.json(mockLeaderboard);
  }
}

