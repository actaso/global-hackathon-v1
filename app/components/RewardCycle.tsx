'use client';

import { useState, useEffect } from 'react';
import { Clock, Bell, BookOpen } from 'lucide-react';

export default function RewardCycle() {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59 };
        }
        return prev;
      });
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden border border-slate-700/50 shadow-lg">
      <div className="p-6">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center flex-shrink-0 shadow-inner border border-blue-500/20">
              <Clock className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-base mb-1.5">Reward Cycle Closes In</h3>
              <p className="text-slate-400 text-xs">
                Sep 01 – Sep 30 • Winners announced next business day
              </p>
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-3">
            <div className="text-center px-4 py-2 bg-slate-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-semibold text-white">{timeRemaining.days}</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Days</div>
            </div>
            <div className="text-slate-600 text-xl">:</div>
            <div className="text-center px-4 py-2 bg-slate-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-semibold text-white">{timeRemaining.hours}</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Hours</div>
            </div>
            <div className="text-slate-600 text-xl">:</div>
            <div className="text-center px-4 py-2 bg-slate-800/50 rounded-lg backdrop-blur-sm">
              <div className="text-3xl font-semibold text-white">{timeRemaining.minutes}</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Minutes</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg text-sm font-medium transition-all shadow-sm">
              <Bell className="w-4 h-4" />
              <span>Set Reminder</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm">
              <BookOpen className="w-4 h-4" />
              <span>View Rules</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-slate-800/60 backdrop-blur-sm px-6 py-3.5 border-t border-slate-700/50">
        <p className="text-slate-400 text-xs flex items-center gap-2">
          <span className="text-base">💡</span>
          Camera feed simulation shown. Connect your video stream to display live traffic monitoring.
        </p>
      </div>
    </div>
  );
}

