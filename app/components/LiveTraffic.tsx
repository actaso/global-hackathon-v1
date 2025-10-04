'use client';

import { useState, useEffect } from 'react';
import { Camera, RefreshCw, Upload, Video, AlertTriangle, Car, CheckCircle } from 'lucide-react';

export default function LiveTraffic() {
  const [cameraLocation, setCameraLocation] = useState('City-Intersection-07');
  const [lastSync, setLastSync] = useState('2s ago');
  const [safeEvents, setSafeEvents] = useState(12);
  const [vehicles, setVehicles] = useState(46);
  const [warnings, setWarnings] = useState(2);
  const [isLive, setIsLive] = useState(true);

  // Mock vehicle detections
  const [detections, setDetections] = useState([
    { id: 1, vehicle: 'Car • DL-7824', position: 'top' },
    { id: 2, vehicle: 'Car • MP-5410', position: 'middle' },
    { id: 3, vehicle: '', position: 'bottom' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastSync(`${Math.floor(Math.random() * 10) + 1}s ago`);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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
              <span>Synced {lastSync}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-medium transition-all">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reconnect</span>
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-medium transition-all">
              <Upload className="w-3.5 h-3.5" />
              <span>Change Source</span>
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Video Feed */}
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 rounded-lg overflow-hidden border-2 border-slate-300/50 relative shadow-inner">
              {/* Mock traffic light and road */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* Traffic light */}
                  <div className="inline-block bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 mb-8 shadow-lg">
                    <div className="space-y-2">
                      <div className="w-5 h-5 bg-red-500 rounded-full shadow-lg ring-2 ring-red-500/30"></div>
                      <div className="w-5 h-5 bg-slate-700 rounded-full"></div>
                      <div className="w-5 h-5 bg-slate-700 rounded-full"></div>
                    </div>
                  </div>
                  {/* Road marking */}
                  <div className="w-full h-32 bg-slate-800/80 relative backdrop-blur-sm rounded">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1 h-full border-l-4 border-dashed border-amber-400/80"></div>
                  </div>
                </div>
              </div>

              {/* Live indicator */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 bg-red-600/90 backdrop-blur-sm rounded-lg border border-red-700/50 shadow-lg">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-white">LIVE</span>
              </div>
            </div>

            {/* Status note */}
            <p className="text-xs text-slate-500 mt-3 text-center">
              Camera feed displayed at left. Simulation at right mirrors detections for clarity.
            </p>
          </div>

          {/* Detection Display */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-lg p-6 border border-slate-200/60">
            <div className="space-y-3">
              {detections.map((detection, index) => (
                  <div
                    key={detection.id}
                    className={`${
                      detection.vehicle ? 'bg-white border-slate-300/60 shadow-sm' : 'bg-slate-50 border-slate-200/60'
                    } rounded-lg p-3.5 border transition-all`}
                  >
                    {detection.vehicle ? (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-700">{detection.vehicle}</span>
                        {index === 1 && (
                          <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-md">
                            {detection.vehicle.split('• ')[1]}
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="h-5"></div>
                    )}
                  </div>
              ))}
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

