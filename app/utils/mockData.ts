import { TrafficEvent, LeaderboardEntry, Reward, Winner, CommunityStats } from '@/types';

// Vehicle IDs
const VEHICLE_IDS = [
  'AB-1023', 'LM-3341', 'MP-5410', 'AS-8891', 'ZX-2295',
  'QP-7741', 'KL-9012', 'RT-4456', 'UV-2233', 'WX-7788',
  'CD-1122', 'EF-3344', 'GH-5566', 'IJ-7788', 'KL-9900'
];

// Mock locations
const LOCATIONS = [
  'City-Intersection-07',
  'Main Street',
  'Park Avenue',
  'City Center',
  'Stockholm South',
  'Täby District',
  'Kungsholmen',
  'Södermalm',
  'Östermalm'
];

// Generate random vehicle ID
export function getRandomVehicleId(): string {
  return VEHICLE_IDS[Math.floor(Math.random() * VEHICLE_IDS.length)];
}

// Generate random location
export function getRandomLocation(): string {
  return LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
}

// Generate a random traffic event
export function generateTrafficEvent(): TrafficEvent {
  const speedLimit = 70;
  const isSafe = Math.random() > 0.15; // 85% safe rate
  const speed = isSafe
    ? Math.floor(Math.random() * 25) + 45 // 45-69 km/h
    : Math.floor(Math.random() * 30) + 71; // 71-100 km/h

  const event: TrafficEvent = {
    id: `event-${Date.now()}-${Math.random()}`,
    vehicleId: getRandomVehicleId(),
    speed,
    speedLimit,
    timestamp: new Date(),
    location: getRandomLocation(),
    isSafe,
  };

  if (isSafe) {
    event.points = 10;
  } else {
    const overspeed = speed - speedLimit;
    event.fine = Math.min(50 + overspeed * 2, 200);
  }

  return event;
}

// Generate initial leaderboard
export function generateLeaderboard(count: number = 10): LeaderboardEntry[] {
  const entries: LeaderboardEntry[] = [];
  
  for (let i = 0; i < count; i++) {
    const safeEvents = Math.floor(Math.random() * 200) + 150;
    const totalEvents = Math.floor(safeEvents / (0.85 + Math.random() * 0.1));
    const points = safeEvents * 10;
    
    entries.push({
      rank: i + 1,
      vehicleId: VEHICLE_IDS[i] || `CAR-${i}`,
      points: points - (i * 150),
      safeEvents,
      totalEvents,
      safetyRate: (safeEvents / totalEvents) * 100,
    });
  }

  // Sort by points
  entries.sort((a, b) => b.points - a.points);
  
  // Update ranks
  entries.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  return entries;
}

// Generate rewards catalog
export function getRewards(): Reward[] {
  return [
    {
      id: 'concert',
      type: 'concert',
      name: 'Concert Tickets',
      pointsRequired: 500,
      available: 12,
      icon: '🎫',
    },
    {
      id: 'movie',
      type: 'movie',
      name: 'Movie Passes',
      pointsRequired: 250,
      available: 45,
      icon: '🎬',
    },
    {
      id: 'gift',
      type: 'gift',
      name: 'Gift Cards',
      pointsRequired: 100,
      available: 89,
      icon: '🎁',
    },
    {
      id: 'fuel',
      type: 'fuel',
      name: 'Fuel Discount',
      pointsRequired: 150,
      available: 67,
      icon: '⛽',
    },
  ];
}

// Generate recent winners
export function generateRecentWinners(count: number = 5): Winner[] {
  const winners: Winner[] = [];
  const rewards = ['Movie Passes', 'Concert Tickets', 'Gift Cards', 'Fuel Discount'];
  
  for (let i = 0; i < count; i++) {
    winners.push({
      vehicleId: getRandomVehicleId(),
      rewardName: rewards[Math.floor(Math.random() * rewards.length)],
      wonAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
    });
  }

  return winners;
}

// Get community stats
export function getCommunityStats(): CommunityStats {
  return {
    averageSpeedBefore: 78,
    averageSpeedNow: 61,
    reductionPercentage: 22,
    activeDrivers: 2847,
    finesCollected: 18500,
    rewardsPaid: 15240,
    estimatedLivesSaved: 15,
  };
}

// Calculate reward pool
export function calculateRewardPool(finesCollected: number, rewardsPaid: number): number {
  return finesCollected - rewardsPaid;
}

// Generate mock statistics
export function generateStatistics() {
  const stats = getCommunityStats();
  return {
    _id: 'overall',
    totalEvents: 15234,
    safeEvents: 12847,
    unsafeEvents: 2387,
    totalFines: stats.finesCollected,
    totalRewards: stats.rewardsPaid,
    averageSpeed: stats.averageSpeedNow,
    speedLimit: 70,
    activeVehicles: stats.activeDrivers,
    lastUpdated: new Date(),
  };
}

// Generate mock vehicle data
export function generateVehicleData(vehicleId: string) {
  const safeEvents = Math.floor(Math.random() * 50) + 30;
  const totalEvents = Math.floor(safeEvents / 0.85);
  const unsafeEvents = totalEvents - safeEvents;
  
  return {
    vehicleId,
    safeEvents,
    unsafeEvents,
    totalEvents,
    points: safeEvents * 10,
    fines: unsafeEvents * 80,
    safetyRate: (safeEvents / totalEvents) * 100,
    rank: Math.floor(Math.random() * 100) + 1,
    lastSeen: new Date(),
  };
}

// Generate mock events for a vehicle
export function generateVehicleEvents(vehicleId: string, count: number = 10) {
  const events = [];
  for (let i = 0; i < count; i++) {
    const event = generateTrafficEvent();
    event.vehicleId = vehicleId;
    event.timestamp = new Date(Date.now() - i * 60 * 60 * 1000); // hourly events
    events.push(event);
  }
  return events;
}

