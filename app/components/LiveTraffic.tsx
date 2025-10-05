'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, AlertTriangle, Car, CheckCircle } from 'lucide-react';

export default function LiveTraffic() {
  const [cameraLocation] = useState('City-Intersection-07');
  const [lastSync] = useState('Live');
  const [safeEvents, setSafeEvents] = useState(102);
  const [vehicles, setVehicles] = useState(12);
  const [warnings, setWarnings] = useState(23);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Update numbers randomly every 2-5 seconds
    const interval = setInterval(() => {
      // Randomly increase safe events by 1-10
      setSafeEvents(prev => prev + Math.floor(Math.random() * 10) + 1);
      
      // Randomly increase vehicles by 1-3
      setVehicles(prev => prev + Math.floor(Math.random() * 3) + 1);
      
      // Randomly increase warnings by 0-2
      setWarnings(prev => prev + Math.floor(Math.random() * 3));
    }, Math.random() * 3000 + 2000); // Random interval between 2-5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/40 rounded-2xl overflow-hidden shadow-sm border border-slate-200/40">
      {/* Header */}
      <div className="bg-white/30 px-6 py-4 border-b border-slate-200/40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-0.5">Live Traffic Monitoring</h2>
              <p className="text-xs text-slate-600 font-medium">
                Camera Feed • Real-time Detection
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6">
        {/* Camera Controls */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/50 rounded-xl text-slate-700 text-xs font-semibold shadow-sm border border-slate-200/40">
              <Camera className="w-3.5 h-3.5 text-blue-600" />
              <span>{cameraLocation}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50/50 border border-emerald-200/50 rounded-xl text-emerald-700 text-xs font-semibold shadow-sm">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>{lastSync}</span>
            </div>
          </div>
        </div>

        {/* Video Feed */}
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 blur-xl"></div>
          <div 
            ref={containerRef}
            className="relative aspect-video bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden border-2 border-white/20 shadow-2xl"
          >
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/cars.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Live indicator */}
            <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 bg-red-500/90 backdrop-blur-sm rounded-lg shadow-lg border border-red-600/50">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-bold text-white">LIVE</span>
            </div>

            {/* Accuracy badge */}
            <div className="absolute top-3 right-3 px-2.5 py-1.5 glass-dark rounded-lg shadow-lg">
              <span className="text-white text-xs font-mono font-semibold">98.5% Accuracy</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200/40">
          <div className="text-center p-4 rounded-xl bg-white/40 transition-all border border-slate-200/40">
            <div className="flex items-center justify-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center border border-white/20 shadow-lg">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{safeEvents}</div>
            <div className="text-xs text-slate-600 font-semibold">Safe Events</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/40 transition-all border border-slate-200/40">
            <div className="flex items-center justify-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center border border-white/20 shadow-lg">
                <Car className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{vehicles}</div>
            <div className="text-xs text-slate-600 font-semibold">Vehicles</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-white/40 transition-all border border-slate-200/40">
            <div className="flex items-center justify-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center border border-white/20 shadow-lg">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">{warnings}</div>
            <div className="text-xs text-slate-600 font-semibold">Warnings</div>
          </div>
        </div>
      </div>
    </div>
  );
}

