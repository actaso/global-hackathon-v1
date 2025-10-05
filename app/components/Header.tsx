'use client';

import { Info, Play } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-white font-semibold text-lg">D</span>
            </div>
            <span className="text-slate-900 font-semibold text-lg tracking-tight">DriveSafe</span>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg font-medium transition-all text-sm">
              <Info className="w-4 h-4" />
              <span>How it works</span>
            </button>
            <button className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm hover:shadow text-sm">
              <Play className="w-4 h-4" />
              <span>Start Session</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

