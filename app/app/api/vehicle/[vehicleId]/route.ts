import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { generateVehicleData, generateVehicleEvents } from '@/utils/mockData';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ vehicleId: string }> }
) {
  try {
    const { vehicleId } = await params;

    const db = await getDatabase();

    // If no database, use mock data
    if (!db) {
      console.log('Using mock data for vehicle:', vehicleId);
      const vehicleStats = generateVehicleData(vehicleId);
      const events = generateVehicleEvents(vehicleId, 20);
      
      return NextResponse.json({
        ...vehicleStats,
        events,
      });
    }

    // Get vehicle stats
    const vehicleStats = await db
      .collection('vehicles')
      .findOne({ vehicleId });

    if (!vehicleStats) {
      // Return mock data instead of 404
      const mockVehicleStats = generateVehicleData(vehicleId);
      const mockEvents = generateVehicleEvents(vehicleId, 20);
      
      return NextResponse.json({
        ...mockVehicleStats,
        events: mockEvents,
      });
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

