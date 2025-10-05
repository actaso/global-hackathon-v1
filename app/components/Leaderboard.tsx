'use client';

import { useState, useEffect } from 'react';

interface LeaderboardEntry {
  rank: number;
  vehicleId: string;
  points: number;
  safeEvents?: number;
  totalEvents?: number;
  safetyRate?: number;
}

interface LeaderboardProps {
  compact?: boolean;
}

export default function Leaderboard({ compact = false }: LeaderboardProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard?limit=10');
      if (response.ok) {
        const data = await response.json();
        setEntries(data);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-slate-100 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-blue-600';
    if (rank === 2) return 'bg-gradient-to-br from-slate-400 to-slate-500 text-white border-slate-400';
    if (rank === 3) return 'bg-gradient-to-br from-orange-400 to-orange-500 text-white border-orange-400';
    return 'bg-slate-100 text-slate-700 border-slate-300';
  };

  const getProgressColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-blue-600 to-blue-700';
    if (rank === 2) return 'bg-slate-500';
    if (rank === 3) return 'bg-orange-400';
    return 'bg-slate-300';
  };

  if (compact) {
    return (
      <div className="space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.rank}
              className="flex items-center gap-3 p-4 bg-slate-50/50 rounded-lg hover:bg-slate-100 transition-all border border-slate-200/60 hover:border-slate-300"
            >
              {/* Rank Badge */}
              <div
                className={`w-9 h-9 rounded-lg border flex items-center justify-center font-semibold text-sm shadow-sm ${getRankColor(
                  entry.rank
                )}`}
              >
                {entry.rank}
              </div>

              {/* Avatar */}
              <div className="w-9 h-9 rounded-lg bg-slate-300 flex items-center justify-center text-slate-700 font-medium text-xs shadow-sm">
                {entry.vehicleId.substring(0, 2)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-slate-900 text-sm truncate">{entry.vehicleId}</span>
                  <span className="text-xs font-semibold text-slate-900 ml-2 bg-slate-200 px-2 py-0.5 rounded">{entry.points}</span>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-slate-200 rounded-full h-2 shadow-inner">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 shadow-sm ${getProgressColor(
                      entry.rank
                    )}`}
                    style={{ width: `${entry.safetyRate || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Leaderboard</h2>
          <p className="text-sm text-gray-500">Top safe vehicles today</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4">
          {entries.map((entry) => (
            <div
              key={entry.rank}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              {/* Rank Badge */}
              <div
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold ${getRankColor(
                  entry.rank
                )}`}
              >
                {entry.rank}
              </div>

              {/* Avatar */}
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                {entry.vehicleId.substring(0, 2)}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{entry.vehicleId}</span>
                  <span className="text-sm font-bold text-gray-900">{entry.points} pts</span>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(
                      entry.rank
                    )}`}
                    style={{ width: `${entry.safetyRate || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 
