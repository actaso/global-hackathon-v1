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
    <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-sm">
      {/* Tabs Header */}
      <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200/60">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3.5 font-medium text-xs transition-all relative ${
                activeTab === tab.id
                  ? 'text-slate-900 bg-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-700"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="min-h-[420px]">
        {activeTab === 'leaderboard' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600">Top safe vehicles today</p>
            </div>
            <Leaderboard compact />
          </div>
        )}
        {activeTab === 'rewards' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600">Accumulated from community fines</p>
            </div>
            <RewardPool compact />
          </div>
        )}
        {activeTab === 'winners' && (
          <div className="p-6">
            <div className="mb-4">
              <p className="text-xs text-slate-600">Recent reward recipients</p>
            </div>
            <RecentWinners compact />
          </div>
        )}
      </div>
    </div>
  );
}

