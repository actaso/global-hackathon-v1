'use client';

import { useState, useEffect } from 'react';
import { MoreHorizontal, Trophy } from 'lucide-react';

interface Event {
  vehicleId: string;
  speed: number;
  points: number;
  timestamp: string;
  isSafe: boolean;
}

interface RecentWinnersProps {
  compact?: boolean;
}

export default function RecentWinners({ compact = false }: RecentWinnersProps) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecentEvents();
  }, []);

  const fetchRecentEvents = async () => {
    try {
      const response = await fetch('/api/events/latest');
      if (response.ok) {
        const data = await response.json();
        // Filter only safe driving events
        const safeEvents = data.filter((e: Event) => e.isSafe && e.points > 0);
        setEvents(safeEvents.slice(0, 5));
      }
    } catch (error) {
      console.error('Error fetching recent events:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200/60 p-6">
        <div className="animate-pulse space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-16 bg-slate-100 rounded-lg"></div>
          ))}
        </div>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="space-y-3">
          {events.map((event, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200/60 hover:bg-gradient-to-r hover:from-emerald-100 hover:to-teal-100 hover:border-emerald-300 transition-all"
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                <Trophy className="w-5 h-5" />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-900 text-sm">{event.vehicleId}</div>
                <div className="text-xs text-emerald-700 mt-0.5 font-medium">+{event.points} points • {event.speed.toFixed(1)} km/h</div>
              </div>

              {/* More Options */}
              <button className="p-1.5 hover:bg-white rounded-lg transition-colors">
                <MoreHorizontal className="w-4 h-4 text-slate-400" />
              </button>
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
          <h2 className="text-lg font-semibold text-gray-900">Recent Winners</h2>
          <p className="text-sm text-gray-500">Celebrating safe driving</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="space-y-4">
          {events.map((event, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200"
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-white font-semibold shadow-md">
                <Trophy className="w-6 h-6" />
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{event.vehicleId}</div>
                <div className="text-sm text-green-700 font-medium">+{event.points} points • {event.speed.toFixed(1)} km/h</div>
              </div>

              {/* More Options */}
              <button className="p-2 hover:bg-white rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 
