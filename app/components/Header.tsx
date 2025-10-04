'use client';

import { Info, Play } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-[#1E293B] border-b border-[#334155] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            <span className="text-white font-bold text-xl">DriveSafe</span>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-[#F59E0B] text-[#0F172A] rounded-lg font-medium hover:bg-[#D97706] transition-all duration-200 hover:shadow-lg">
              <Info className="w-4 h-4" />
              <span>How it works</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] text-white rounded-lg font-medium hover:bg-[#2563EB] transition-all duration-200 hover:shadow-lg">
              <Play className="w-4 h-4" />
              <span>Start Session</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

