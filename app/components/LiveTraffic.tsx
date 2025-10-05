'use client';

import { useState, useEffect, useRef } from 'react';
import { Camera, RefreshCw, Upload, Video, AlertTriangle, Car, CheckCircle } from 'lucide-react';
import { io, Socket } from 'socket.io-client';

interface DetectionBox {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  vehicle_id: string;
  speed?: number;
  is_safe: boolean;
}

export default function LiveTraffic() {
  const [cameraLocation, setCameraLocation] = useState('City-Intersection-07');
  const [lastSync, setLastSync] = useState('2s ago');
  const [safeEvents, setSafeEvents] = useState(0);
  const [vehicles, setVehicles] = useState(0);
  const [warnings, setWarnings] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [frameData, setFrameData] = useState<string | null>(null);
  const [activeVehicles, setActiveVehicles] = useState(0);
  const [detectionBoxes, setDetectionBoxes] = useState<DetectionBox[]>([]);
  const [useLocalVideo, setUseLocalVideo] = useState(true);
  
  const socketRef = useRef<Socket | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // WebSocket connection
  useEffect(() => {
    // Connect to backend WebSocket
    const socket = io('http://localhost:5000', {
      transports: ['websocket', 'polling'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('✅ Connected to backend');
      setIsLive(true);
      socket.emit('request_stats');
    });

    socket.on('disconnect', () => {
      console.log('❌ Disconnected from backend');
      setIsLive(false);
    });

    socket.on('video_frame', (data: { frame: string; frame_number: number; active_vehicles: number }) => {
      setFrameData(`data:image/jpeg;base64,${data.frame}`);
      setActiveVehicles(data.active_vehicles);
      setVehicles(data.active_vehicles);
      setLastSync('Just now');
    });

    socket.on('traffic_event', (event: any) => {
      if (event.is_safe) {
        setSafeEvents((prev: number) => prev + 1);
      } else {
        setWarnings((prev: number) => prev + 1);
      }
    });

    socket.on('stats_update', (stats: any) => {
      if (stats.total_safe_events !== undefined) {
        setSafeEvents(stats.total_safe_events);
      }
      if (stats.total_violations !== undefined) {
        setWarnings(stats.total_violations);
      }
    });

    // Request stats every 5 seconds
    const statsInterval = setInterval(() => {
      if (socket.connected) {
        socket.emit('request_stats');
      }
    }, 5000);

    return () => {
      clearInterval(statsInterval);
      socket.disconnect();
    };
  }, []);

  const handleReconnect = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current.connect();
    }
  };

  // Mock detection boxes for demonstration (remove when backend works)
  useEffect(() => {
    if (useLocalVideo) {
      const mockInterval = setInterval(() => {
        // Simulate vehicle detections
        const mockBoxes: DetectionBox[] = [
          {
            x1: 15,
            y1: 35,
            x2: 30,
            y2: 55,
            vehicle_id: 'CAR-101',
            speed: 45.3,
            is_safe: true,
          },
          {
            x1: 50,
            y1: 40,
            x2: 68,
            y2: 62,
            vehicle_id: 'CAR-102',
            speed: 72.8,
            is_safe: false,
          },
          {
            x1: 70,
            y1: 30,
            x2: 85,
            y2: 48,
            vehicle_id: 'TRUCK-201',
            speed: 58.1,
            is_safe: true,
          },
        ];
        setDetectionBoxes(mockBoxes);
        setActiveVehicles(mockBoxes.length);
        setVehicles(mockBoxes.length);
      }, 2000);

      return () => clearInterval(mockInterval);
    }
  }, [useLocalVideo]);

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
            <button 
              onClick={handleReconnect}
              className="flex items-center gap-1.5 px-3 py-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg text-xs font-medium transition-all"
            >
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
          {/* Video Feed with Bounding Boxes */}
          <div className="relative">
            <div 
              ref={containerRef}
              className="aspect-video bg-black rounded-lg overflow-hidden border-2 border-slate-300/50 relative shadow-inner"
            >
              {/* Local Video Playback */}
              {useLocalVideo ? (
                <>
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

                  {/* SVG Overlay for Bounding Boxes */}
                  <svg
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 10 }}
                  >
                    {detectionBoxes.map((box, idx) => (
                      <g key={`${box.vehicle_id}-${idx}`}>
                        {/* Bounding Box Rectangle */}
                        <rect
                          x={`${box.x1}%`}
                          y={`${box.y1}%`}
                          width={`${box.x2 - box.x1}%`}
                          height={`${box.y2 - box.y1}%`}
                          fill="none"
                          stroke={box.is_safe ? '#22c55e' : '#ef4444'}
                          strokeWidth="3"
                          rx="4"
                        />
                        {/* Label Background */}
                        <rect
                          x={`${box.x1}%`}
                          y={`${box.y1 - 3}%`}
                          width="120"
                          height="24"
                          fill={box.is_safe ? '#22c55e' : '#ef4444'}
                          opacity="0.9"
                          rx="4"
                        />
                        {/* Label Text */}
                        <text
                          x={`${box.x1 + 1}%`}
                          y={`${box.y1 - 0.5}%`}
                          fill="white"
                          fontSize="12"
                          fontWeight="600"
                          fontFamily="system-ui"
                        >
                          {box.vehicle_id}{box.speed ? ` | ${box.speed.toFixed(1)} km/h` : ''}
                        </text>
                      </g>
                    ))}
                  </svg>
                </>
              ) : (
                /* Backend Stream with Pre-rendered Boxes */
                <>
                  {frameData ? (
                    <img
                      src={frameData}
                      alt="Live traffic feed with vehicle detection"
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <Video className="w-12 h-12 text-slate-400 mx-auto mb-3 animate-pulse" />
                        <p className="text-slate-400 text-sm">
                          Waiting for backend stream...
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Live indicator */}
              <div className="absolute bottom-3 left-3 flex items-center gap-2 px-3 py-1.5 bg-red-600/90 backdrop-blur-sm rounded-lg border border-red-700/50 shadow-lg" style={{ zIndex: 20 }}>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-white">LIVE</span>
              </div>

              {/* Active Vehicles Counter */}
              {detectionBoxes.length > 0 && (
                <div className="absolute top-3 right-3 flex items-center gap-2 px-3 py-1.5 bg-blue-600/90 backdrop-blur-sm rounded-lg border border-blue-700/50 shadow-lg" style={{ zIndex: 20 }}>
                  <Car className="w-3.5 h-3.5 text-white" />
                  <span className="text-xs font-semibold text-white">
                    {detectionBoxes.length} Tracking
                  </span>
                </div>
              )}

              {/* Toggle Video Source Button */}
              <button
                onClick={() => setUseLocalVideo(!useLocalVideo)}
                className="absolute top-3 left-3 px-2.5 py-1 bg-slate-800/80 backdrop-blur-sm text-white text-xs rounded-md hover:bg-slate-700/80 transition-colors"
                style={{ zIndex: 20 }}
              >
                {useLocalVideo ? '📹 Local' : '🌐 Stream'}
              </button>
            </div>

            {/* Status note */}
            <p className="text-xs text-slate-500 mt-3 text-center">
              {useLocalVideo 
                ? 'Local video playback with real-time detection overlay' 
                : 'Backend stream with YOLO-based vehicle detection'
              }
            </p>
          </div>

          {/* Detection Info */}
          <div className="bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-lg p-6 border border-slate-200/60">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Detection Information</h3>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-slate-200/60">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Green Boxes</span>
                </div>
                <p className="text-xs text-slate-600 ml-11">
                  Vehicles driving within speed limit (≤60 km/h)
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 border border-slate-200/60">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded flex items-center justify-center">
                    <span className="text-white text-xs font-bold">!</span>
                  </div>
                  <span className="text-sm font-medium text-slate-700">Red Boxes</span>
                </div>
                <p className="text-xs text-slate-600 ml-11">
                  Vehicles exceeding speed limit (&gt;60 km/h)
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 border border-slate-200/60">
                <div className="flex items-center gap-3 mb-2">
                  <Video className="w-8 h-8 text-purple-600" />
                  <span className="text-sm font-medium text-slate-700">Video Source</span>
                </div>
                <p className="text-xs text-slate-600 ml-11">
                  📹 Local: Direct video playback with overlay
                  <br />
                  🌐 Stream: Backend-processed frames
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 border border-slate-200/60">
                <div className="flex items-center gap-3 mb-2">
                  <Camera className="w-8 h-8 text-blue-600" />
                  <span className="text-sm font-medium text-slate-700">Real-time Tracking</span>
                </div>
                <p className="text-xs text-slate-600 ml-11">
                  Each vehicle is assigned a unique ID and tracked continuously with speed monitoring
                </p>
              </div>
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

