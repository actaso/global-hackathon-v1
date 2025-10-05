import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET(
  request: Request,
  { params }: { params: { vehicleId: string } }
) {
  try {
    const vehicleId = params.vehicleId;

    const db = await getDatabase();

    // Get vehicle stats
    const vehicleStats = await db
      .collection('vehicles')
      .findOne({ vehicleId });

    if (!vehicleStats) {
      return NextResponse.json(
        { error: `No data found for vehicle ${vehicleId}` },
        { status: 404 }
      );
    }

    // Get vehicle events
    const events = await db
      .collection('traffic_events')
      .find({ vehicleId })
      .sort({ timestamp: -1 })
      .toArray();

    const response = {
      ...vehicleStats,
      events,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching vehicle data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch vehicle data' },
      { status: 500 }
    );
  }
}

