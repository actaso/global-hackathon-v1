'use client';

import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-slate-900">SafeDrive AI</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Features</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">How It Works</a>
              <a href="#rewards" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Rewards</a>
              <button 
                onClick={() => router.push('/dashboard')}
                className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg text-sm font-medium hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                View Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

        {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Large gradient orbs */}
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-400/30 via-cyan-300/20 to-transparent rounded-full blur-3xl animate-float"></div>
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-purple-400/30 via-pink-300/20 to-transparent rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-tr from-blue-300/20 via-cyan-200/15 to-transparent rounded-full blur-3xl animate-float-slow"></div>
          
          {/* Floating shapes */}
          <div className="absolute top-20 left-[10%] w-16 h-16 bg-blue-200/40 rounded-lg rotate-12 animate-float"></div>
          <div className="absolute top-40 right-[15%] w-12 h-12 bg-purple-200/40 rounded-full animate-float-delayed"></div>
          <div className="absolute bottom-32 left-[20%] w-20 h-20 bg-cyan-200/30 rounded-lg -rotate-12 animate-float-slow"></div>
          <div className="absolute top-1/3 right-[25%] w-8 h-8 bg-pink-200/40 rounded-full animate-float"></div>
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-slate-200/50 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-full mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-blue-700 text-sm font-medium">Powered by AI Vision & Real-Time Analytics</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
              <span className="inline-block">Drive Safe,</span>
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-gradient-x">
                  Win Big
                </span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-blue-400/20 via-purple-400/20 to-blue-400/20 blur-lg"></span>
              </span>
            </h1>

            <p className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              The world's first AI-powered traffic safety platform that rewards responsible driving. 
              Monitor traffic in real-time, recognize safe drivers, and build safer communities together.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => router.push('/dashboard')}
                className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
              >
                Explore Live Dashboard
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
              <button className="px-8 py-4 bg-white border-2 border-slate-300 text-slate-700 rounded-xl text-lg font-semibold hover:border-slate-400 hover:bg-slate-50 transition-all shadow-sm hover:shadow flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { 
                value: '1M+', 
                label: 'Vehicles Tracked', 
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                ),
                gradient: 'from-blue-500 to-cyan-500' 
              },
              { 
                value: '98.5%', 
                label: 'Accuracy Rate', 
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                gradient: 'from-purple-500 to-pink-500' 
              },
              { 
                value: '24/7', 
                label: 'Real-Time Monitoring', 
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                gradient: 'from-yellow-500 to-orange-500' 
              },
              { 
                value: '$50K+', 
                label: 'Rewards Distributed', 
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                gradient: 'from-green-500 to-emerald-500' 
              }
            ].map((stat, i) => (
              <div key={i} className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-6 text-center hover:border-blue-300 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-1">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`}></div>
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-3 transform group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-slate-600 text-sm font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-24 w-96 h-96 bg-gradient-to-tr from-purple-200/30 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-gradient-to-tl from-cyan-200/20 to-transparent rounded-full blur-2xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-blue-600 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-blue-100 rounded-full">✦ Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Advanced AI Technology
            </h2>
            <p className="text-xl text-slate-600">
              Powered by cutting-edge computer vision and machine learning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ),
                title: 'YOLO Object Detection',
                description: 'Real-time vehicle detection using state-of-the-art YOLOv8 neural network. Identifies cars, motorcycles, buses, and trucks with 98.5% accuracy.',
                color: 'blue'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: 'Speed Estimation',
                description: 'Advanced algorithms track vehicle movement and estimate speed with perspective correction. Automatically flags vehicles exceeding safe limits.',
                color: 'purple'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                ),
                title: 'License Plate Recognition',
                description: 'OCR-powered plate reading with EasyOCR. Identifies and tracks individual vehicles for personalized safety scoring and rewards.',
                color: 'green'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: 'Live Analytics',
                description: 'Real-time traffic statistics, safety metrics, and trend analysis. Interactive dashboards show traffic patterns and safety insights.',
                color: 'yellow'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                ),
                title: 'Reward System',
                description: 'Gamified incentives for safe driving. Earn points, climb leaderboards, and win prizes for maintaining good driving behavior.',
                color: 'orange'
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: 'Community Impact',
                description: 'Track safety improvements in your area. See how the community benefits from collective safe driving practices.',
                color: 'pink'
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group relative bg-white/80 backdrop-blur-sm border border-slate-200 rounded-3xl p-8 hover:border-blue-300 hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${feature.color}-400/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500`}></div>
                
                <div className="relative">
                  <div className={`w-16 h-16 bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  
                  {/* Arrow indicator on hover */}
                  <div className="mt-4 flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-2">
                    <span className="text-sm font-medium">Learn more</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-purple-600 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-purple-100 rounded-full">✦ How It Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-slate-600">
              Simple, transparent, and automated
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-32 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-400/30 via-purple-400/50 to-blue-400/30 rounded-full"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              {[
                {
                  step: '01',
                  title: 'AI Detection',
                  description: 'Cameras powered by YOLO detect and track vehicles in real-time',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  ),
                  gradient: 'from-blue-500 to-cyan-500'
                },
                {
                  step: '02',
                  title: 'Speed Analysis',
                  description: 'Algorithms calculate speed and identify safe vs. unsafe driving',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  ),
                  gradient: 'from-purple-500 to-pink-500'
                },
                {
                  step: '03',
                  title: 'Smart Tracking',
                  description: 'License plates are recognized and linked to driver profiles',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  ),
                  gradient: 'from-indigo-500 to-purple-500'
                },
                {
                  step: '04',
                  title: 'Rewards',
                  description: 'Safe drivers earn points and climb the leaderboard',
                  icon: (
                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  ),
                  gradient: 'from-amber-500 to-orange-500'
                }
              ].map((step, i) => (
                <div key={i} className="relative group">
                  {/* Step Number Badge */}
                  <div className="relative mb-6 flex justify-center">
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 z-10`}>
                      <span className="text-white text-2xl font-bold">{step.step}</span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center hover:border-blue-300 hover:shadow-xl transition-all duration-500 group-hover:scale-105 min-h-[280px] flex flex-col">
                    {/* Icon */}
                    <div className={`inline-flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br ${step.gradient} text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{step.title}</h3>
                    <p className="text-slate-600 text-base leading-relaxed flex-grow">{step.description}</p>
                  </div>

                  {/* Connection Arrow (visible on large screens) */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-14 -right-8 transform z-10">
                      <svg className="w-16 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 64 32">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 16h60m0 0l-8-8m8 8l-8 8" />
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
      <section id="rewards" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-amber-200/20 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-orange-200/20 to-transparent rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="text-orange-600 text-sm font-semibold tracking-wider uppercase px-4 py-2 bg-orange-100 rounded-full">✦ Rewards</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Earn While You Drive
            </h2>
            <p className="text-xl text-slate-600">
              Safe driving pays off with real rewards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                tier: 'Bronze',
                points: '0-1000',
                rewards: ['10% fuel discount', 'Safety tips', 'Monthly newsletter'],
                color: 'from-orange-400 to-orange-500',
                bgGradient: 'from-orange-50/50 to-white',
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                )
              },
              {
                tier: 'Silver',
                points: '1000-5000',
                rewards: ['25% fuel discount', 'Insurance discount', 'Priority support', 'Bronze rewards'],
                color: 'from-slate-500 to-slate-600',
                bgGradient: 'from-slate-50/50 to-white',
                featured: true,
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                )
              },
              {
                tier: 'Gold',
                points: '5000+',
                rewards: ['50% fuel discount', 'Free car wash', 'VIP events', 'All previous rewards'],
                color: 'from-amber-400 to-amber-500',
                bgGradient: 'from-amber-50/50 to-white',
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                )
              }
            ].map((tier, i) => (
              <div 
                key={i} 
                className={`group relative bg-gradient-to-br ${tier.bgGradient} backdrop-blur-sm border-2 ${tier.featured ? 'border-blue-400 scale-105 shadow-2xl' : 'border-transparent'} rounded-3xl p-8 hover:scale-105 hover:shadow-2xl transition-all duration-500 overflow-hidden`}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Decorative circles */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${tier.color} opacity-5 rounded-full blur-3xl`}></div>
                <div className={`absolute -bottom-12 -left-12 w-32 h-32 bg-gradient-to-tr ${tier.color} opacity-5 rounded-full blur-3xl`}></div>
                
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="relative">
                  {/* Icon Badge */}
                  <div className={`w-24 h-24 bg-gradient-to-br ${tier.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                    {tier.icon}
                  </div>
                  
                  {/* Tier Name */}
                  <h3 className="text-3xl font-bold text-slate-900 text-center mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-slate-900 group-hover:to-slate-700 transition-all">
                    {tier.tier}
                  </h3>
                  
                  {/* Points Range */}
                  <div className="text-center mb-6">
                    <span className={`inline-block px-4 py-2 bg-gradient-to-r ${tier.color} text-white rounded-full text-sm font-semibold shadow-md`}>
                      {tier.points} points
                    </span>
                  </div>
                  
                  {/* Divider */}
                  <div className={`w-16 h-1 bg-gradient-to-r ${tier.color} mx-auto mb-6 rounded-full`}></div>
                  
                  {/* Features List */}
                  <ul className="space-y-4">
                    {tier.rewards.map((reward, j) => (
                      <li key={j} className="flex items-start gap-3 text-slate-700 group/item">
                        <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mt-0.5 shadow-sm">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-base font-medium group-hover/item:text-slate-900 transition-colors">{reward}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA Button */}
                  <button className={`mt-8 w-full py-3 px-6 bg-gradient-to-r ${tier.color} text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2`}>
                    Choose {tier.tier}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button 
              onClick={() => router.push('/dashboard')}
              className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              Start Earning Today
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        {/* Background animations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-blue-200/20 via-purple-200/20 to-pink-200/20 rounded-full blur-3xl animate-pulse"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl">
            {/* Decorative elements */}
            <div className="absolute inset-0 bg-grid-white/5"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            
            {/* Floating shapes */}
            <div className="absolute top-8 left-8 w-12 h-12 bg-white/10 rounded-lg rotate-12 animate-float"></div>
            <div className="absolute bottom-8 right-8 w-16 h-16 bg-white/10 rounded-full animate-float-delayed"></div>
            
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to Make Roads Safer?
              </h2>
              <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join thousands of drivers who are already earning rewards for safe driving. 
                Start your journey today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => router.push('/dashboard')}
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl text-lg font-semibold hover:bg-blue-50 transition-all shadow-lg hover:scale-105 hover:shadow-xl"
                >
                  View Live Dashboard
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl text-lg font-semibold hover:bg-white/10 transition-all hover:scale-105">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-slate-900">SafeDrive AI</span>
              </div>
              <p className="text-slate-600 text-sm">
                Making roads safer through AI-powered monitoring and community rewards.
              </p>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="text-slate-600 hover:text-slate-900 text-sm">Features</a></li>
                <li><a href="#how-it-works" className="text-slate-600 hover:text-slate-900 text-sm">How It Works</a></li>
                <li><a href="#rewards" className="text-slate-600 hover:text-slate-900 text-sm">Rewards</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">About Us</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Careers</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Blog</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Contact</a></li>
              </ul>
            </div>
          <div>
              <h4 className="text-slate-900 font-semibold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Terms of Service</a></li>
                <li><a href="#" className="text-slate-600 hover:text-slate-900 text-sm">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-200 text-center text-slate-600 text-sm">
            <p>&copy; 2025 SafeDrive AI. All rights reserved. Built with ❤️ for safer communities.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
