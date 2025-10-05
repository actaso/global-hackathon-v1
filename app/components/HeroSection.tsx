'use client';

export default function HeroSection() {
  return (
    <div className="bg-white rounded-xl p-8 mb-6 border border-slate-200/60 shadow-sm">
      <div className="flex items-center justify-between gap-8">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-slate-900 mb-3 tracking-tight leading-tight">
            Drive Safe, Win Big: Where Good Drivers Become Everyday Heroes
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
            Real-time traffic safety monitoring with live activity detection, rising rewards, and community recognition.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg text-sm font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm hover:shadow whitespace-nowrap">
            Join Leaderboard
          </button>
          <button className="px-6 py-2.5 border border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 rounded-lg text-sm font-medium transition-all whitespace-nowrap">
            View Rules
          </button>
        </div>
      </div>
    </div>
  );
}

