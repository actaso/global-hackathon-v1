import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import LiveTraffic from '@/components/LiveTraffic';
import TabbedPanel from '@/components/TabbedPanel';
import RewardCycle from '@/components/RewardCycle';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <HeroSection />

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Live Traffic (spans 2 columns on large screens) */}
          <div className="lg:col-span-2">
            <LiveTraffic />
          </div>

          {/* Right Column - Tabbed Panel */}
          <div>
            <TabbedPanel />
          </div>
        </div>

        {/* Bottom Section - Reward Cycle */}
        <RewardCycle />
      </main>
    </div>
  );
}
