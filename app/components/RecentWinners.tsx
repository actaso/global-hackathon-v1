'use client';

import { MoreHorizontal } from 'lucide-react';

interface Winner {
  vehicle: string;
  reward: string;
}

interface RecentWinnersProps {
  compact?: boolean;
}

export default function RecentWinners({ compact = false }: RecentWinnersProps) {
  const winners: Winner[] = [
    { vehicle: 'Car • ZX-2295', reward: 'Won: Movie Passes' },
    { vehicle: 'Car • QP-7741', reward: 'Won: Concert Tickets' },
  ];

  if (compact) {
    return (
      <div className="space-y-3">
          {winners.map((winner, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200/60 hover:bg-gradient-to-r hover:from-emerald-100 hover:to-teal-100 hover:border-emerald-300 transition-all"
            >
              {/* Avatar */}
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                {winner.vehicle.split('• ')[1].substring(0, 2)}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-900 text-sm">{winner.vehicle}</div>
                <div className="text-xs text-emerald-700 mt-0.5 font-medium">{winner.reward}</div>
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
          {winners.map((winner, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200"
            >
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-white font-semibold shadow-md">
                {winner.vehicle.split('• ')[1].substring(0, 2)}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="font-semibold text-gray-900">{winner.vehicle}</div>
                <div className="text-sm text-green-700 font-medium">{winner.reward}</div>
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
 
