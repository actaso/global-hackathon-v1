'use client';

import { useState } from 'react';
import { BarChart3, DollarSign, Award } from 'lucide-react';
import Leaderboard from './Leaderboard';
import RewardPool from './RewardPool';
import RecentWinners from './RecentWinners';

type TabType = 'leaderboard' | 'rewards' | 'winners';

export default function TabbedPanel() {
  const [activeTab, setActiveTab] = useState<TabType>('leaderboard');

  const tabs = [
    { id: 'leaderboard' as TabType, label: 'Leaderboard', icon: BarChart3 },
    { id: 'rewards' as TabType, label: 'Rewards', icon: DollarSign },
    { id: 'winners' as TabType, label: 'Winners', icon: Award },
  ];

  return (
    <div className="bg-white/40 rounded-2xl overflow-hidden shadow-sm border border-slate-200/40">
      {/* Tabs Header */}
      <div className="bg-white/30 border-b border-slate-200/40">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-4 font-semibold text-xs transition-all relative ${
                activeTab === tab.id
                  ? 'text-slate-900 bg-white/50'
                  : 'text-slate-600'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-t-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="relative min-h-[420px]">
        {activeTab === 'leaderboard' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600 font-semibold flex items-center gap-2">
                <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                Top safe vehicles today
              </p>
            </div>
            <Leaderboard compact />
          </div>
        )}
        {activeTab === 'rewards' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600 font-semibold flex items-center gap-2">
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                Accumulated from community fines
              </p>
            </div>
            <RewardPool compact />
          </div>
        )}
        {activeTab === 'winners' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600 font-semibold flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                Recent reward recipients
              </p>
            </div>
            <RecentWinners compact />
          </div>
        )}
      </div>
    </div>
  );
}

