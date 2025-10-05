'use client';

import { useState, useRef } from 'react';
import { Camera, AlertTriangle, Car, CheckCircle } from 'lucide-react';

export default function LiveTraffic() {
  const [cameraLocation] = useState('City-Intersection-07');
  const [lastSync] = useState('Live');
  const [safeEvents] = useState(847);
  const [vehicles] = useState(3);
  const [warnings] = useState(23);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-50 to-white px-6 py-4 border-b border-slate-200/60">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900 mb-1">Live Traffic Monitoring</h2>
            <p className="text-xs text-slate-500">
              Camera Feed • Real-time Detection
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Camera Controls */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100/80 rounded-lg text-slate-700 text-xs font-medium">
              <Camera className="w-3.5 h-3.5" />
              <span>{cameraLocation}</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200/50 rounded-lg text-emerald-700 text-xs font-medium">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
              <span>{lastSync}</span>
            </div>
          </div>
        </div>

        {/* Video Feed */}
        <div className="relative">
          <div 
            ref={containerRef}
            className="aspect-video bg-black rounded-lg overflow-hidden border-2 border-slate-300/50 relative shadow-inner"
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
            <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 bg-red-600/90 backdrop-blur-sm rounded-lg border border-red-700/50 shadow-lg">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-white">LIVE</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-200/60">
          <div className="text-center p-3 rounded-lg hover:bg-emerald-50/50 transition-colors">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-lg flex items-center justify-center border border-emerald-200/50">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <div className="text-2xl font-semibold text-slate-900 mb-1">{safeEvents}</div>
            <div className="text-xs text-slate-600 font-medium">Safe Events</div>
          </div>
          <div className="text-center p-3 rounded-lg hover:bg-blue-50/50 transition-colors border-x border-slate-200/60">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center border border-blue-200/50">
                <Car className="w-4 h-4 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-semibold text-slate-900 mb-1">{vehicles}</div>
            <div className="text-xs text-slate-600 font-medium">Vehicles</div>
          </div>
          <div className="text-center p-3 rounded-lg hover:bg-amber-50/50 transition-colors">
            <div className="flex items-center justify-center mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-100 to-amber-50 rounded-lg flex items-center justify-center border border-amber-200/50">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-semibold text-slate-900 mb-1">{warnings}</div>
            <div className="text-xs text-slate-600 font-medium">Warnings</div>
          </div>
        </div>
      </div>
    </div>
  );
}

