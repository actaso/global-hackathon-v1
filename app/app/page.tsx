'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState({
    vehicles: 0,
    accuracy: 0,
    rewards: 0,
    drivers: 0
  });

  useEffect(() => {
    setIsVisible(true);
    
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Animated counters
    const animateCounter = (target: number, key: 'vehicles' | 'accuracy' | 'rewards' | 'drivers') => {
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCounters(prev => ({ ...prev, [key]: target }));
          clearInterval(timer);
        } else {
          setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
        }
      }, 30);
    };

    const statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounter(1000000, 'vehicles');
          animateCounter(98.5, 'accuracy');
          animateCounter(50000, 'rewards');
          animateCounter(100000, 'drivers');
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      statsObserver.observe(statsRef.current);
    }

    return () => {
      observer.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen smooth-scroll overflow-hidden relative">
      {/* Dynamic Gradient Background */}
      <div className="fixed inset-0 -z-20 bg-white"></div>
      <div className="fixed inset-0 -z-10">
        {/* Animated base gradient layer */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 animate-gradient-shift" style={{ backgroundSize: '400% 400%' }}></div>
        
        {/* Large floating gradient orbs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-300/30 via-cyan-200/20 to-transparent rounded-full blur-3xl animate-float-slow"></div>
        <div className="absolute bottom-0 left-0 w-[900px] h-[900px] bg-gradient-to-tr from-purple-300/30 via-pink-200/20 to-transparent rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-r from-indigo-300/25 via-blue-200/15 to-transparent rounded-full blur-3xl animate-float"></div>
        
        {/* Additional accent orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-cyan-200/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-pink-200/20 to-transparent rounded-full blur-3xl animate-float-delayed" style={{ animationDelay: '1s' }}></div>
        
        {/* Subtle mesh overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"></div>
      </div>
      {/* Modern Navigation with Glassmorphism */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="relative w-11 h-11 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div className="absolute inset-0 bg-white rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                SafeDrive AI
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-semibold relative group">
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              <a href="#how-it-works" className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-semibold relative group">
                How It Works
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              <a href="#rewards" className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-semibold relative group">
                Rewards
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-300 group-hover:w-full rounded-full"></span>
              </a>
              <button 
                onClick={() => router.push('/dashboard')}
                className="group relative px-6 py-2.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-sm font-bold overflow-hidden transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Dashboard
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with Modern Gradient Mesh */}
      <section className="relative pt-32 pb-24 px-6 lg:px-8 overflow-hidden">
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-10"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full">
          {/* Stacked Layout - Text Above Video */}
          <div className="flex flex-col gap-12">
            {/* Content Section */}
            <div className={`max-w-4xl mx-auto text-center space-y-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 glass border border-blue-200/50 rounded-full shadow-md hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
                </span>
                <svg className="w-4 h-4 text-blue-600 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-blue-700 text-sm font-bold">AI-Powered Traffic Safety</span>
                <svg className="w-4 h-4 text-blue-600 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>

              {/* Main Headline */}
              <div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-4 leading-[1.1] tracking-tight">
                  <span className="inline-block">Drive Safe,</span>
                  <br />
                  <span className="relative inline-block mt-2">
                    <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient-shift">
                      Get Rewarded
                    </span>
                    {/* Animated underline */}
                    <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 300 12" fill="none">
                      <path d="M2 10C50 5 100 2 150 3C200 4 250 7 298 10" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" className="animate-dash"/>
                      <defs>
                        <linearGradient id="gradient" x1="0" y1="0" x2="300" y2="0">
                          <stop offset="0%" stopColor="#3B82F6" />
                          <stop offset="50%" stopColor="#6366F1" />
                          <stop offset="100%" stopColor="#8B5CF6" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </span>
                </h1>

                <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
                  The world's first <span className="text-blue-600 font-bold">AI-powered platform</span> that rewards responsible driving. Monitor traffic in real-time, recognize safe drivers, and build safer communities.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => router.push('/dashboard')}
                  className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-base font-bold overflow-hidden transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl flex items-center gap-2"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    View Live Dashboard
                    <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300"></div>
                </button>
                <button className="group px-6 py-3 glass hover:bg-slate-50 border-2 border-slate-200 hover:border-blue-300 text-slate-900 rounded-xl text-base font-bold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-4 h-4 text-white fill-white ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </div>
                  Watch Demo
                </button>
              </div>

            </div>

            {/* Video Preview Section */}
            <div className={`max-w-2xl mx-auto w-full transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="relative group">
                <div className="absolute -inset-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-30 blur-2xl transition-opacity duration-500"></div>
                <div className="relative glass rounded-2xl p-2 shadow-xl">
                  <div className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden">
                    <video className="w-full h-full object-cover" autoPlay loop muted playsInline>
                      <source src="/cars2.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1.5 bg-red-500/90 backdrop-blur-sm rounded-lg shadow-lg">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      <span className="text-white text-xs font-bold">LIVE</span>
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1.5 bg-black/60 backdrop-blur-sm rounded-lg">
                      <span className="text-white text-xs font-mono">98.5% Accuracy</span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 glass-dark rounded-lg p-2">
                      <div className="flex items-center justify-between text-white text-xs">
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <span className="font-semibold text-[11px]">City-Intersection-07</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                            <span className="text-[10px]">3 Safe</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                            <span className="text-[10px]">0 Violations</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Stats */}
          <div ref={statsRef} className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {[
              { value: `${(counters.vehicles / 1000000).toFixed(1)}M+`, label: 'Vehicles Tracked', icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4', gradient: 'from-blue-500 to-cyan-500' },
              { value: `${counters.accuracy.toFixed(1)}%`, label: 'AI Accuracy', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z', gradient: 'from-indigo-500 to-purple-500' },
              { value: '24/7', label: 'Monitoring', icon: 'M13 10V3L4 14h7v7l9-11h-7z', gradient: 'from-amber-500 to-orange-500' },
              { value: `${(counters.drivers / 1000).toFixed(0)}K+`, label: 'Active Drivers', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', gradient: 'from-emerald-500 to-teal-500' }
            ].map((stat, i) => (
              <div key={i} className="group relative glass rounded-3xl p-6 hover:scale-105 transition-all duration-500 hover:shadow-2xl cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`}></div>
                <div className="relative text-center">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-3 shadow-lg group-hover:shadow-xl transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
                    </svg>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-slate-600 text-xs font-semibold">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="relative py-16 px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            {[
              { value: '100K+', label: 'Trusted Drivers' },
              { value: '50+', label: 'Partner Cities' },
              { value: '$2M+', label: 'Rewards Given' },
              { value: '99.2%', label: 'Satisfaction' }
            ].map((item, i) => (
              <div key={i} className="reveal">
                <div className="text-5xl font-bold mb-2">{item.value}</div>
                <div className="text-blue-100 text-sm font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features - Continue with same structure but add reveal class to animate on scroll... */}
      <section id="features" className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-white via-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-6">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-blue-700 text-sm font-bold tracking-wide uppercase">Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Powered by <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Advanced AI</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
              Cutting-edge technology working 24/7 to keep roads safer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'YOLOv8 Detection', desc: 'Real-time vehicle detection with 98.5% accuracy in any condition', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z', gradient: 'from-blue-500 to-cyan-500', tags: ['98.5% Accurate', 'All Weather', 'Real-time'] },
              { title: 'Speed Analysis', desc: 'Advanced algorithms with perspective correction for precise monitoring', icon: 'M13 10V3L4 14h7v7l9-11h-7z', gradient: 'from-purple-500 to-pink-500', tags: ['Perspective AI', 'Multi-lane', 'Instant'] },
              { title: 'Plate Recognition', desc: 'OCR technology for personalized safety scoring across formats', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', gradient: 'from-emerald-500 to-teal-500', tags: ['Multi-format', 'High Accuracy', 'Secure'] },
              { title: 'Live Analytics', desc: 'Interactive dashboards with real-time insights and visualizations', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', gradient: 'from-amber-500 to-orange-500', tags: ['Real-time', 'Custom Reports', 'AI Insights'] },
              { title: 'Smart Rewards', desc: 'Gamified system with points, leaderboards, and valuable prizes', icon: 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7', gradient: 'from-rose-500 to-red-500', tags: ['Points System', 'Leaderboards', 'Real Prizes'] },
              { title: 'Community Impact', desc: 'Track safety improvements with interactive maps and statistics', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z', gradient: 'from-indigo-500 to-purple-500', tags: ['Safety Maps', 'Stats', 'Reports'] }
            ].map((feature, i) => (
              <div key={i} className="reveal group relative glass rounded-3xl p-8 hover:scale-105 transition-all duration-500 hover:shadow-2xl cursor-pointer" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
                <div className={`absolute -right-12 -top-12 w-40 h-40 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 rounded-full blur-3xl transition-all duration-500 group-hover:scale-150`}></div>
                <div className="relative">
                  <div className={`inline-flex w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{feature.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.tags.map((tag, j) => (
                      <span key={j} className={`px-3 py-1 bg-gradient-to-r ${feature.gradient} text-white text-xs font-semibold rounded-full shadow-sm`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Timeline */}
      <section id="how-it-works" className="relative py-32 px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-6">
              <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-purple-700 text-sm font-bold tracking-wide uppercase">How It Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              From Detection to <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Reward</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
              Four seamless steps powered by artificial intelligence
            </p>
          </div>

          <div className="relative max-w-7xl mx-auto">
            {/* Progress Line */}
            <div className="hidden lg:block absolute top-[88px] left-[50px] right-[50px] h-1">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-purple-400/20 via-indigo-500/20 to-orange-400/20 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'AI Detection', desc: 'Cameras with YOLOv8 detect vehicles instantly', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z', gradient: 'from-blue-500 to-cyan-500', bg: 'from-blue-50/50 to-cyan-50/50' },
                { step: '02', title: 'Speed Analysis', desc: 'Algorithms identify safe vs unsafe patterns', icon: 'M13 10V3L4 14h7v7l9-11h-7z', gradient: 'from-purple-500 to-pink-500', bg: 'from-purple-50/50 to-pink-50/50' },
                { step: '03', title: 'Smart Tracking', desc: 'Plates linked to personalized profiles', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', gradient: 'from-indigo-500 to-purple-500', bg: 'from-indigo-50/50 to-purple-50/50' },
                { step: '04', title: 'Instant Rewards', desc: 'Earn points and climb leaderboards', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z', gradient: 'from-orange-500 to-amber-500', bg: 'from-orange-50/50 to-amber-50/50' }
              ].map((step, i) => (
                <div key={i} className="reveal relative group" style={{ animationDelay: `${i * 150}ms` }}>
                  {/* Step Number Badge */}
                  <div className="relative mb-6 flex justify-center">
                    <div className={`relative w-[88px] h-[88px] bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-500 z-10 border-4 border-white`}>
                      <span className="text-white text-3xl font-bold">{step.step}</span>
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} rounded-full opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500`}></div>
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`relative bg-gradient-to-br ${step.bg} rounded-3xl p-8 text-center group-hover:scale-105 transition-all duration-500 shadow-lg group-hover:shadow-2xl min-h-[280px] flex flex-col items-center border border-white/60`}>
                    {/* Gradient overlay on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-0 group-hover:opacity-[0.05] rounded-3xl transition-opacity duration-500`}></div>
                    
                    <div className="relative flex flex-col items-center">
                      {/* Icon */}
                      <div className={`inline-flex w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${step.gradient} text-white shadow-lg group-hover:shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        <svg className="w-10 h-10 m-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={step.icon} />
                        </svg>
                      </div>
                      
                      {/* Title */}
                      <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                      
                      {/* Description */}
                      <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Arrow between steps */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-[84px] -right-[44px] z-20">
                      <svg className="w-12 h-8 text-slate-300/60" fill="none" stroke="currentColor" viewBox="0 0 48 32" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2 16h42m0 0l-6-6m6 6l-6 6" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Rewards Section */}
      <section id="rewards" className="relative py-32 px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-6">
              <svg className="w-4 h-4 text-amber-600 fill-amber-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-amber-700 text-sm font-bold tracking-wide uppercase">Rewards</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Drive Safe, <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">Earn More</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
              Real rewards for responsible driving
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { tier: 'Bronze', points: '0-1,000', rewards: ['10% fuel discount', 'Safety tips', 'Newsletter', 'Basic support'], gradient: 'from-orange-500 to-amber-600', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
              { tier: 'Silver', points: '1,000-5,000', rewards: ['25% fuel discount', '15% insurance', 'Priority support', 'Events', 'All Bronze'], gradient: 'from-slate-400 to-slate-600', featured: true, icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
              { tier: 'Gold', points: '5,000+', rewards: ['50% fuel discount', 'Free car wash', 'VIP events', 'Premium insurance', 'All previous'], gradient: 'from-amber-400 to-yellow-500', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' }
            ].map((tier, i) => (
              <div key={i} className={`reveal group relative glass rounded-3xl p-8 ${tier.featured ? 'scale-105 lg:scale-110 border-2 border-blue-500 shadow-2xl z-10' : 'hover:scale-105'} transition-all duration-500 hover:shadow-2xl`} style={{ animationDelay: `${i * 100}ms` }}>
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                      <svg className="w-4 h-4 fill-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Most Popular
                    </div>
                  </div>
                )}
                <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity`}></div>
                <div className="relative text-center mb-8">
                  <div className={`inline-flex w-20 h-20 bg-gradient-to-br ${tier.gradient} rounded-2xl items-center justify-center text-white mb-4 shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={tier.icon} />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{tier.tier}</h3>
                  <div className={`inline-block px-3 py-1 bg-gradient-to-r ${tier.gradient} text-white rounded-full text-xs font-bold shadow-md mb-2`}>
                    {tier.points} points
                  </div>
                </div>
                <div className={`w-16 h-1 bg-gradient-to-r ${tier.gradient} mx-auto mb-6 rounded-full`}></div>
                <ul className="space-y-4 mb-8">
                  {tier.rewards.map((reward, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mt-0.5">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20" strokeWidth={3}>
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-slate-700 text-sm font-medium text-left">{reward}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 px-6 bg-gradient-to-r ${tier.gradient} text-white rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2 group/btn`}>
                  Choose {tier.tier}
                  <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="text-center reveal">
            <button onClick={() => router.push('/dashboard')} className="px-8 py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white rounded-xl text-base font-bold hover:scale-105 transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2">
              Start Earning Today
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-6 lg:px-8 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          {[...Array(10)].map((_, i) => (
            <div key={i} className="absolute w-2 h-2 bg-white rounded-full animate-float" style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, opacity: 0.3 }}></div>
          ))}
        </div>
        <div className="max-w-5xl mx-auto relative text-center reveal">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Ready to Drive Safer?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join thousands earning rewards for safe driving. Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => router.push('/dashboard')} className="group px-8 py-3 bg-white text-blue-600 rounded-xl text-base font-bold hover:scale-105 transition-all shadow-xl hover:shadow-2xl inline-flex items-center gap-2">
              View Live Dashboard
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-xl text-base font-bold hover:bg-white/10 transition-all hover:scale-105 inline-flex items-center gap-2">
              Contact Sales
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold">SafeDrive AI</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Making roads safer through AI-powered monitoring and community rewards.
              </p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'How It Works', 'Rewards', 'Pricing'] },
              { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Cookies', 'Security'] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold mb-4 text-lg">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group">
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-slate-400">
            <p>&copy; 2025 SafeDrive AI. All rights reserved. Built with ❤️ for safer communities.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
