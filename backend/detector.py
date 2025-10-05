"""
YOLO Vehicle Detection Service
Uses YOLOv8 for real-time vehicle detection and tracking
"""

import cv2
import numpy as np
from ultralytics import YOLO
from typing import List, Dict, Tuple, Optional
import time
from collections import defaultdict
import math

class VehicleDetector:
    """YOLOv8-based vehicle detector with speed estimation"""
    
    def __init__(
        self,
        model_path: str = 'yolov8n.pt',
        confidence_threshold: float = 0.5,
        iou_threshold: float = 0.4,
        pixel_to_meter: float = 0.05,
        frame_height: int = 1080
    ):
        """
        Initialize YOLO detector
        
        Args:
            model_path: Path to YOLO model weights
            confidence_threshold: Minimum confidence for detections
            iou_threshold: IOU threshold for NMS
            pixel_to_meter: Calibration ratio (pixels to meters)
            frame_height: Frame height for perspective correction
        """
        print(f"Loading YOLO model: {model_path}")
        self.model = YOLO(model_path)
        self.confidence_threshold = confidence_threshold
        self.iou_threshold = iou_threshold
        self.pixel_to_meter = pixel_to_meter
        self.frame_height = frame_height
        
        # Vehicle tracking
        self.tracks = {}  # track_id -> track_data
        self.next_id = 1
        self.max_track_age = 30  # frames
        
        # COCO classes for vehicles
        self.vehicle_classes = [2, 3, 5, 7]  # car, motorcycle, bus, truck
        self.class_names = {2: 'car', 3: 'motorcycle', 5: 'bus', 7: 'truck'}
        
        print("YOLO model loaded successfully")
    
    def detect(self, frame: np.ndarray) -> List[Dict]:
        """
        Detect vehicles in a frame
        
        Args:
            frame: Input frame (BGR image)
            
        Returns:
            List of detections with bounding boxes and speeds
        """
        # Run YOLO detection
        results = self.model(
            frame,
            conf=self.confidence_threshold,
            iou=self.iou_threshold,
            classes=self.vehicle_classes,
            verbose=False
        )
        
        detections = []
        current_time = time.time()
        
        if len(results) > 0 and results[0].boxes is not None:
            boxes = results[0].boxes
            
            for i in range(len(boxes)):
                box = boxes[i]
                
                # Extract box data
                xyxy = box.xyxy[0].cpu().numpy()  # [x1, y1, x2, y2]
                conf = float(box.conf[0].cpu().numpy())
                cls = int(box.cls[0].cpu().numpy())
                
                # Calculate center point
                center = ((xyxy[0] + xyxy[2]) / 2, (xyxy[1] + xyxy[3]) / 2)
                
                # Match or create track
                track_id = self._match_or_create_track(center, xyxy, cls, current_time)
                
                # Estimate speed
                speed = self._estimate_speed(track_id)
                
                detection = {
                    'id': f'CAR-{track_id:05d}',
                    'class': self.class_names.get(cls, 'vehicle'),
                    'bbox': [float(x) for x in xyxy],  # [x1, y1, x2, y2]
                    'confidence': float(conf),
                    'center': [float(center[0]), float(center[1])],
                    'speed': float(speed) if speed is not None else None
                }
                
                detections.append(detection)
        
        # Clean up old tracks
        self._clean_old_tracks(current_time)
        
        return detections
    
    def _match_or_create_track(
        self,
        center: Tuple[float, float],
        bbox: np.ndarray,
        cls: int,
        timestamp: float
    ) -> int:
        """Match detection to existing track or create new one"""
        
        best_match = None
        best_distance = float('inf')
        max_distance = 150  # pixels
        
        # Try to match with existing tracks
        for track_id, track in self.tracks.items():
            if not track['active']:
                continue
            
            # Check if same class
            if track['class'] != cls:
                continue
            
            # Calculate distance from last position
            last_center = track['centers'][-1]
            distance = math.sqrt(
                (center[0] - last_center[0])**2 +
                (center[1] - last_center[1])**2
            )
            
            if distance < max_distance and distance < best_distance:
                best_distance = distance
                best_match = track_id
        
        if best_match is not None:
            # Update existing track
            track = self.tracks[best_match]
            track['centers'].append(center)
            track['timestamps'].append(timestamp)
            track['bboxes'].append(bbox)
            track['last_seen'] = timestamp
            track['frames_seen'] += 1
            
            # Keep only last 30 positions
            if len(track['centers']) > 30:
                track['centers'].pop(0)
                track['timestamps'].pop(0)
                track['bboxes'].pop(0)
            
            return best_match
        else:
            # Create new track
            track_id = self.next_id
            self.next_id += 1
            
            self.tracks[track_id] = {
                'id': track_id,
                'class': cls,
                'centers': [center],
                'timestamps': [timestamp],
                'bboxes': [bbox],
                'speeds': [],
                'last_seen': timestamp,
                'first_seen': timestamp,
                'frames_seen': 1,
                'active': True
            }
            
            return track_id
    
    def _estimate_speed(self, track_id: int) -> Optional[float]:
        """
        Estimate vehicle speed from position history
        
        Returns:
            Speed in km/h or None if insufficient data
        """
        if track_id not in self.tracks:
            return None
        
        track = self.tracks[track_id]
        
        # Need at least 10 positions
        if len(track['centers']) < 10:
            return None
        
        # Use last 10 positions
        positions = track['centers'][-10:]
        timestamps = track['timestamps'][-10:]
        
        # Calculate displacement
        start_pos = positions[0]
        end_pos = positions[-1]
        
        pixel_distance = math.sqrt(
            (end_pos[0] - start_pos[0])**2 +
            (end_pos[1] - start_pos[1])**2
        )
        
        # Apply perspective correction
        avg_y = (start_pos[1] + end_pos[1]) / 2
        correction = 1.0 + (avg_y / self.frame_height) * 0.5
        
        # Convert to real-world distance (meters)
        real_distance = pixel_distance * self.pixel_to_meter * correction
        
        # Calculate time elapsed
        time_elapsed = timestamps[-1] - timestamps[0]
        
        if time_elapsed == 0:
            return None
        
        # Calculate speed (m/s -> km/h)
        speed_ms = real_distance / time_elapsed
        speed_kmh = speed_ms * 3.6
        
        # Apply exponential moving average for smoothing
        if len(track['speeds']) > 0:
            alpha = 0.3
            last_speed = track['speeds'][-1]
            speed_kmh = alpha * speed_kmh + (1 - alpha) * last_speed
        
        # Store speed history
        track['speeds'].append(speed_kmh)
        if len(track['speeds']) > 10:
            track['speeds'].pop(0)
        
        # Clamp to reasonable values
        speed_kmh = max(0, min(200, speed_kmh))
        
        return speed_kmh
    
    def _clean_old_tracks(self, current_time: float):
        """Remove inactive tracks"""
        max_age = 3.0  # seconds
        
        for track_id in list(self.tracks.keys()):
            track = self.tracks[track_id]
            age = current_time - track['last_seen']
            
            if age > max_age:
                track['active'] = False
            
            # Remove very old tracks
            if age > max_age * 3:
                del self.tracks[track_id]
    
    def get_active_tracks(self) -> List[Dict]:
        """Get all currently active tracks"""
        return [
            track for track in self.tracks.values()
            if track['active']
        ]
    
    def reset(self):
        """Reset all tracks"""
        self.tracks = {}
        self.next_id = 1


class VideoProcessor:
    """Process video stream with YOLO detection"""
    
    def __init__(self, detector: VehicleDetector, camera_source=0):
        """
        Initialize video processor
        
        Args:
            detector: VehicleDetector instance
            camera_source: Camera index, RTSP URL, or video file path
        """
        self.detector = detector
        self.camera_source = camera_source
        self.cap = None
        self.is_running = False
        
    def start(self):
        """Start video capture"""
        if self.camera_source == 'mock':
            print("Running in mock mode (no camera)")
            return
        
        self.cap = cv2.VideoCapture(self.camera_source)
        
        if not self.cap.isOpened():
            raise Exception(f"Failed to open camera: {self.camera_source}")
        
        self.is_running = True
        print(f"Camera opened: {self.camera_source}")
    
    def read_frame(self) -> Optional[np.ndarray]:
        """Read a frame from camera"""
        if self.cap is None:
            return None
        
        ret, frame = self.cap.read()
        return frame if ret else None
    
    def process_frame(self, frame: np.ndarray) -> Tuple[np.ndarray, List[Dict]]:
        """
        Process a single frame
        
        Returns:
            (annotated_frame, detections)
        """
        # Detect vehicles
        detections = self.detector.detect(frame)
        
        # Draw annotations
        annotated_frame = self._draw_annotations(frame.copy(), detections)
        
        return annotated_frame, detections
    
    def _draw_annotations(self, frame: np.ndarray, detections: List[Dict]) -> np.ndarray:
        """Draw bounding boxes and labels on frame"""
        for det in detections:
            bbox = det['bbox']
            x1, y1, x2, y2 = [int(x) for x in bbox]
            
            # Determine color based on speed
            speed = det.get('speed')
            if speed is not None:
                color = (0, 255, 0) if speed <= 75 else (0, 0, 255)  # Green/Red
            else:
                color = (255, 255, 0)  # Yellow if no speed
            
            # Draw bounding box
            cv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)
            
            # Create label
            label = f"{det['id']} - {det['class']}"
            if speed is not None:
                label += f" - {speed:.1f} km/h"
            
            # Draw label background
            (label_w, label_h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
            cv2.rectangle(frame, (x1, y1 - label_h - 10), (x1 + label_w, y1), color, -1)
            
            # Draw label text
            cv2.putText(
                frame, label, (x1, y1 - 5),
                cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1
            )
        
        return frame
    
    def stop(self):
        """Stop video capture"""
        if self.cap is not None:
            self.cap.release()
            self.is_running = False
            print("Camera stopped")
    
    def __del__(self):
        """Cleanup"""
        self.stop()

