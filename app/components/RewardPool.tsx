'use client';

import { Gift, Ticket, Film, Fuel } from 'lucide-react';

interface RewardPoolProps {
  compact?: boolean;
}

export default function RewardPool({ compact = false }: RewardPoolProps) {
  const totalRewards = 12480;
  const rewardTypes = [
    { icon: Ticket, label: 'Concert Tickets', color: 'text-slate-700', bgColor: 'bg-slate-100' },
    { icon: Film, label: 'Movie Passes', color: 'text-slate-700', bgColor: 'bg-slate-100' },
    { icon: Gift, label: 'Gift Cards', color: 'text-slate-700', bgColor: 'bg-slate-100' },
    { icon: Fuel, label: 'Fuel Discount', color: 'text-slate-700', bgColor: 'bg-slate-100' },
  ];

  if (compact) {
    return (
      <div>
        {/* Pool Visualization */}
        <div className="relative mb-6">
          {/* Pool Container */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200/40 shadow-inner">
            <div className="text-center">
              <div className="text-sm font-medium text-blue-700 mb-3">Total Reward Pool</div>
              <div className="text-4xl font-semibold text-blue-900 mb-2">
                ${totalRewards.toLocaleString()}
              </div>
              <div className="text-xs text-blue-600/70">Available for distribution to winners</div>
            </div>
          </div>
        </div>

        {/* Reward Types */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-600 mb-3">Available Rewards</div>
          {rewardTypes.map((reward, index) => (
            <div
              key={index}
              className="flex items-center gap-3 px-4 py-3 bg-slate-50/50 rounded-lg border border-slate-200/60 hover:bg-slate-100 hover:border-slate-300 transition-all"
            >
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <reward.icon className="w-4 h-4 text-slate-600" />
              </div>
              <span className="text-sm font-medium text-slate-700">{reward.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Reward Pool</h2>
          <p className="text-sm text-gray-500">Grows as the community drives safely</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Pool Visualization */}
        <div className="relative mb-6">
          {/* Pool Container */}
          <div className="h-32 bg-gradient-to-t from-amber-400 via-amber-300 to-amber-200 rounded-2xl border-4 border-gray-300 relative overflow-hidden">
            {/* Water effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-red-400/30 to-transparent"></div>
            
            {/* Amount Display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 drop-shadow-sm">
                  ${totalRewards.toLocaleString()}
                </div>
                <div className="text-sm font-medium text-gray-700 mt-1">Total rewards available</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reward Types */}
        <div className="flex gap-3 justify-center">
          {rewardTypes.map((reward, index) => (
            <button
              key={index}
              className={`flex items-center gap-2 px-4 py-2 ${reward.bgColor} rounded-lg border border-gray-200 hover:shadow-md transition-all`}
            >
              <reward.icon className={`w-5 h-5 ${reward.color}`} />
              <span className={`font-semibold text-sm ${reward.color}`}>{reward.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
 
