'use client';

import { useState, useEffect } from 'react';
import { Clock, Bell, BookOpen } from 'lucide-react';

export default function RewardCycle() {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 3,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000); // Update every second

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/40 rounded-2xl overflow-hidden shadow-sm border border-slate-200/40">
      <div className="p-6">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg border border-white/20">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900 font-bold text-lg mb-1">Reward Cycle Closes In</h3>
              <p className="text-slate-600 text-xs font-medium">
                Sep 01 – Sep 30 • Winners announced next business day
              </p>
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-3">
            <div className="text-center px-5 py-3 bg-white/50 rounded-xl border border-slate-200/40 shadow-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{timeRemaining.days}</div>
              <div className="text-xs text-slate-600 mt-1 font-bold">Days</div>
            </div>
            <div className="text-slate-400 text-2xl font-bold">:</div>
            <div className="text-center px-5 py-3 bg-white/50 rounded-xl border border-slate-200/40 shadow-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{timeRemaining.hours}</div>
              <div className="text-xs text-slate-600 mt-1 font-bold">Hours</div>
            </div>
            <div className="text-slate-400 text-2xl font-bold">:</div>
            <div className="text-center px-5 py-3 bg-white/50 rounded-xl border border-slate-200/40 shadow-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">{timeRemaining.minutes}</div>
              <div className="text-xs text-slate-600 mt-1 font-bold">Minutes</div>
            </div>
            <div className="text-slate-400 text-2xl font-bold">:</div>
            <div className="text-center px-5 py-3 bg-white/50 rounded-xl border border-slate-200/40 shadow-sm">
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">{String(timeRemaining.seconds).padStart(2, '0')}</div>
              <div className="text-xs text-slate-600 mt-1 font-bold">Seconds</div>
            </div>
          </div>

        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50/50 px-6 py-4 border-t border-slate-200/40">
        <p className="text-slate-600 text-xs flex items-center gap-2 font-medium">
          <span className="text-base">💡</span>
          <span>Camera feed simulation shown. Connect your video stream to display live traffic monitoring.</span>
        </p>
      </div>
    </div>
  );
}

