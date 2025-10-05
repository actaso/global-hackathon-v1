// Traffic Event Types
export interface TrafficEvent {
  id: string;
  vehicleId: string;
  speed: number;
  speedLimit: number;
  timestamp: Date;
  location: string;
  isSafe: boolean;
  points?: number;
  fine?: number;
}

// Leaderboard Entry
export interface LeaderboardEntry {
  rank: number;
  vehicleId: string;
  avatar?: string;
  points: number;
  safeEvents: number;
  totalEvents: number;
  safetyRate: number;
  isCurrentUser?: boolean;
}

// Reward Types
export interface Reward {
  id: string;
  type: 'concert' | 'movie' | 'gift' | 'fuel';
  name: string;
  pointsRequired: number;
  available: number;
  icon: string;
}

// Winner
export interface Winner {
  vehicleId: string;
  avatar?: string;
  rewardName: string;
  wonAt: Date;
}

// Camera Feed
export interface CameraInfo {
  id: string;
  location: string;
  speedLimit: number;
  safeCount: number;
  violationCount: number;
  isActive: boolean;
}

// Stats
export interface CommunityStats {
  averageSpeedBefore: number;
  averageSpeedNow: number;
  reductionPercentage: number;
  activeDrivers: number;
  finesCollected: number;
  rewardsPaid: number;
  estimatedLivesSaved: number;
}

