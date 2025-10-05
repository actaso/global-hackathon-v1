import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();
    const statistics = await db
      .collection('statistics')
      .findOne({ _id: 'overall' });

    if (!statistics) {
      return NextResponse.json(
        { error: 'No statistics available' },
        { status: 404 }
      );
    }

    return NextResponse.json(statistics);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}

