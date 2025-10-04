'use client';

import { Heart } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="bg-[#1E293B] rounded-2xl p-8 mb-6 shadow-xl border border-[#334155]">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <Heart className="w-6 h-6 text-white fill-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white mb-2">
              Drive Safe, Win Big: Where Good Drivers Become Everyday Heroes
            </h1>
            <p className="text-[#94A3B8] text-base">
              Real-time traffic safety game with live activity, rising rewards, and community recognition.
            </p>
          </div>
        </div>
        <div className="flex gap-3 ml-4">
          <button className="px-6 py-3 bg-[#3B82F6] text-white rounded-lg font-medium hover:bg-[#2563EB] transition-all duration-200 hover:shadow-lg whitespace-nowrap">
            Join Leaderboard
          </button>
          <button className="px-6 py-3 bg-[#F59E0B] text-[#0F172A] rounded-lg font-medium hover:bg-[#D97706] transition-all duration-200 hover:shadow-lg whitespace-nowrap">
            View Rules
          </button>
        </div>
      </div>
    </div>
  );
}

