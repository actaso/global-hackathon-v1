import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateStatistics } from '@/utils/mockData';

export async function GET() {
  try {
    const db = await getDatabase();
    
    // If no database, use mock data
    if (!db) {
      console.log('Using mock statistics data');
      const mockStatistics = generateStatistics();
      return NextResponse.json(mockStatistics);
    }

    const statistics = await db
      .collection('statistics')
      .findOne({ _id: 'overall' } as any);

    if (!statistics) {
      console.log('No statistics data in DB, using mock data');
      const mockStatistics = generateStatistics();
      return NextResponse.json(mockStatistics);
    }

    return NextResponse.json(statistics);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    // Return mock data on error
    const mockStatistics = generateStatistics();
    return NextResponse.json(mockStatistics);
  }
}

