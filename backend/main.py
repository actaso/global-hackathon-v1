"""
Main processing script for traffic monitoring system
Processes video, detects vehicles, reads plates, calculates scores
"""

import cv2
import json
import time
from datetime import datetime
from pathlib import Path
from typing import List, Dict, Optional
import argparse

from detector import VehicleDetector, VideoProcessor
from plate_reader import PlateReader
from mongo_db import get_db


class TrafficMonitoringSystem:
    """Complete traffic monitoring and scoring system"""
    
    def __init__(
        self,
        video_path: str,
        speed_limit: float = 70.0,
        output_dir: str = "output",
        show_video: bool = False
    ):
        """
        Initialize traffic monitoring system
        
        Args:
            video_path: Path to input video file
            speed_limit: Speed limit in km/h
            output_dir: Directory to save output files
            show_video: Whether to display video window
        """
        self.video_path = video_path
        self.speed_limit = speed_limit
        self.output_dir = Path(output_dir)
        self.show_video = show_video
        
        # Create output directory
        self.output_dir.mkdir(exist_ok=True)
        
        # Initialize components
        print("Initializing YOLO detector...")
        self.detector = VehicleDetector(
            model_path='yolov8n.pt',
            confidence_threshold=0.5,
            pixel_to_meter=0.05
        )
        
        print("Initializing plate reader...")
        self.plate_reader = PlateReader(languages=['en'], gpu=False)
        
        # Data storage
        self.traffic_events = []
        self.vehicle_records = {}  # vehicleId -> record
        self.processed_tracks = set()  # Track IDs we've already scored
        
        # Initialize MongoDB connection
        self.db = get_db()
        
        print("System initialized successfully")
    
    def process_video(self):
        """Process the video file and generate events"""
        
        print(f"\nProcessing video: {self.video_path}")
        
        # Open video
        cap = cv2.VideoCapture(self.video_path)
        
        if not cap.isOpened():
            raise Exception(f"Failed to open video: {self.video_path}")
        
        # Get video properties
        fps = int(cap.get(cv2.CAP_PROP_FPS))
        total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        
        print(f"Video properties: {width}x{height} @ {fps} fps, {total_frames} frames")
        
        # Setup video writer for output
        output_video_path = self.output_dir / "processed_video.mp4"
        fourcc = cv2.VideoWriter_fourcc(*'mp4v')
        out = cv2.VideoWriter(str(output_video_path), fourcc, fps, (width, height))
        
        frame_count = 0
        start_time = time.time()
        
        try:
            while True:
                ret, frame = cap.read()
                
                if not ret:
                    break
                
                frame_count += 1
                
                # Process every frame
                detections = self.detector.detect(frame)
                
                # Process each detection
                for det in detections:
                    self._process_detection(det, frame, frame_count)
                
                # Draw annotations
                annotated_frame = self._draw_annotations(frame.copy(), detections)
                
                # Write to output video
                out.write(annotated_frame)
                
                # Show video if requested
                if self.show_video:
                    cv2.imshow('Traffic Monitoring', annotated_frame)
                    if cv2.waitKey(1) & 0xFF == ord('q'):
                        print("Processing interrupted by user")
                        break
                
                # Progress update
                if frame_count % 30 == 0:
                    progress = (frame_count / total_frames) * 100
                    elapsed = time.time() - start_time
                    fps_actual = frame_count / elapsed if elapsed > 0 else 0
                    print(f"Progress: {frame_count}/{total_frames} ({progress:.1f}%) @ {fps_actual:.1f} fps")
        
        finally:
            # Cleanup
            cap.release()
            out.release()
            if self.show_video:
                cv2.destroyAllWindows()
        
        elapsed_time = time.time() - start_time
        print(f"\nProcessing complete: {frame_count} frames in {elapsed_time:.1f}s")
        print(f"Average FPS: {frame_count/elapsed_time:.1f}")
        print(f"Output video saved to: {output_video_path}")
        
        # Generate final scores
        self._finalize_scores()
    
    def _process_detection(self, detection: Dict, frame, frame_count: int):
        """Process a single vehicle detection"""
        
        vehicle_id = detection['id']
        speed = detection.get('speed')
        bbox = detection['bbox']
        
        # Skip if no speed calculated yet
        if speed is None or speed < 5:  # Ignore very slow/stationary vehicles
            return
        
        # Try to read license plate (only occasionally to save compute)
        plate_number = None
        if frame_count % 15 == 0:  # Try every 15 frames
            plate_number = self.plate_reader.read_plate(frame, bbox)
        
        # Use plate number if found, otherwise use track ID
        if plate_number:
            display_id = plate_number
        else:
            # Extract numeric part of track ID
            track_num = int(vehicle_id.split('-')[1])
            display_id = self.plate_reader.generate_mock_plate(track_num)
        
        # Check if this vehicle has been recorded
        if display_id not in self.vehicle_records:
            self.vehicle_records[display_id] = {
                'vehicleId': display_id,
                'speeds': [],
                'events': [],
                'first_seen': frame_count,
                'last_seen': frame_count
            }
        
        # Update vehicle record
        record = self.vehicle_records[display_id]
        record['speeds'].append(speed)
        record['last_seen'] = frame_count
    
    def _finalize_scores(self):
        """Calculate final scores and generate events for all vehicles"""
        
        print("\nGenerating traffic events and scores...")
        
        for vehicle_id, record in self.vehicle_records.items():
            if len(record['speeds']) < 10:  # Need enough data points
                continue
            
            # Calculate average speed
            avg_speed = sum(record['speeds']) / len(record['speeds'])
            max_speed = max(record['speeds'])
            
            # Determine if safe driving
            is_safe = avg_speed <= self.speed_limit
            
            # Create traffic event
            event = {
                'id': f"event-{vehicle_id}-{int(time.time())}",
                'vehicleId': vehicle_id,
                'speed': round(avg_speed, 1),
                'maxSpeed': round(max_speed, 1),
                'speedLimit': self.speed_limit,
                'timestamp': datetime.now().isoformat(),
                'location': 'Highway-Monitor-01',
                'isSafe': is_safe,
                'dataPoints': len(record['speeds'])
            }
            
            # Calculate points or fine
            if is_safe:
                # Reward safe driving
                event['points'] = 10
                event['fine'] = 0
            else:
                # Calculate fine based on overspeed
                overspeed = avg_speed - self.speed_limit
                fine = min(50 + overspeed * 2, 200)
                event['points'] = 0
                event['fine'] = round(fine, 2)
            
            self.traffic_events.append(event)
        
        print(f"Generated {len(self.traffic_events)} traffic events")
        print(f"Safe drivers: {sum(1 for e in self.traffic_events if e['isSafe'])}")
        print(f"Violations: {sum(1 for e in self.traffic_events if not e['isSafe'])}")
    
    def _draw_annotations(self, frame, detections: List[Dict]):
        """Draw bounding boxes and information on frame"""
        
        for det in detections:
            bbox = det['bbox']
            x1, y1, x2, y2 = [int(x) for x in bbox]
            
            # Get speed
            speed = det.get('speed')
            
            # Determine color based on speed
            if speed is not None:
                if speed <= self.speed_limit:
                    color = (0, 255, 0)  # Green - safe
                else:
                    color = (0, 0, 255)  # Red - violation
            else:
                color = (255, 255, 0)  # Yellow - no speed yet
            
            # Draw bounding box
            cv2.rectangle(frame, (x1, y1), (x2, y2), color, 2)
            
            # Create label
            if speed is not None:
                label = f"{det['id']}: {speed:.1f} km/h"
            else:
                label = f"{det['id']}: Tracking..."
            
            # Draw label background
            (label_w, label_h), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.6, 2)
            cv2.rectangle(frame, (x1, y1 - label_h - 10), (x1 + label_w + 10, y1), color, -1)
            
            # Draw label text
            cv2.putText(
                frame, label, (x1 + 5, y1 - 5),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2
            )
        
        # Draw speed limit info
        info_text = f"Speed Limit: {self.speed_limit} km/h"
        cv2.putText(
            frame, info_text, (10, 30),
            cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2
        )
        
        return frame
    
    def generate_leaderboard(self) -> List[Dict]:
        """Generate leaderboard from traffic events"""
        
        # Aggregate by vehicle
        vehicle_stats = {}
        
        for event in self.traffic_events:
            vehicle_id = event['vehicleId']
            
            if vehicle_id not in vehicle_stats:
                vehicle_stats[vehicle_id] = {
                    'vehicleId': vehicle_id,
                    'points': 0,
                    'safeEvents': 0,
                    'totalEvents': 0
                }
            
            stats = vehicle_stats[vehicle_id]
            stats['totalEvents'] += 1
            stats['points'] += event['points']
            
            if event['isSafe']:
                stats['safeEvents'] += 1
        
        # Convert to leaderboard entries
        leaderboard = []
        for vehicle_id, stats in vehicle_stats.items():
            entry = {
                'vehicleId': vehicle_id,
                'points': stats['points'],
                'safeEvents': stats['safeEvents'],
                'totalEvents': stats['totalEvents'],
                'safetyRate': round((stats['safeEvents'] / stats['totalEvents']) * 100, 1) if stats['totalEvents'] > 0 else 0
            }
            leaderboard.append(entry)
        
        # Sort by points (descending)
        leaderboard.sort(key=lambda x: x['points'], reverse=True)
        
        # Add ranks
        for i, entry in enumerate(leaderboard):
            entry['rank'] = i + 1
        
        return leaderboard
    
    def generate_statistics(self) -> Dict:
        """Generate overall statistics"""
        
        total_events = len(self.traffic_events)
        safe_count = sum(1 for e in self.traffic_events if e['isSafe'])
        violation_count = total_events - safe_count
        
        avg_speed = sum(e['speed'] for e in self.traffic_events) / total_events if total_events > 0 else 0
        total_fines = sum(e.get('fine', 0) for e in self.traffic_events)
        total_rewards = sum(e.get('points', 0) for e in self.traffic_events)
        
        return {
            'totalVehicles': len(self.vehicle_records),
            'totalEvents': total_events,
            'safeCount': safe_count,
            'violationCount': violation_count,
            'safetyRate': round((safe_count / total_events) * 100, 1) if total_events > 0 else 0,
            'averageSpeed': round(avg_speed, 1),
            'speedLimit': self.speed_limit,
            'totalFines': round(total_fines, 2),
            'totalRewards': total_rewards,
            'rewardPool': round(total_fines - (total_rewards * 0.1), 2)  # Assuming 1 point = $0.10
        }
    
    def save_results(self):
        """Save all results to JSON files and MongoDB"""
        
        print("\nSaving results...")
        
        # Save traffic events (JSON files for backup)
        events_file = self.output_dir / "traffic_events.json"
        with open(events_file, 'w') as f:
            json.dump(self.traffic_events, f, indent=2)
        print(f"Traffic events saved to: {events_file}")
        
        # Save leaderboard
        leaderboard = self.generate_leaderboard()
        leaderboard_file = self.output_dir / "leaderboard.json"
        with open(leaderboard_file, 'w') as f:
            json.dump(leaderboard, f, indent=2)
        print(f"Leaderboard saved to: {leaderboard_file}")
        
        # Save statistics
        stats = self.generate_statistics()
        stats_file = self.output_dir / "statistics.json"
        with open(stats_file, 'w') as f:
            json.dump(stats, f, indent=2)
        print(f"Statistics saved to: {stats_file}")
        
        # Save to MongoDB
        print("\nSaving to MongoDB...")
        
        # Save all events to MongoDB
        if self.traffic_events:
            count = self.db.insert_events_bulk(self.traffic_events)
            print(f"✅ Inserted {count} events to MongoDB")
        
        # Save leaderboard to MongoDB
        if leaderboard:
            self.db.update_leaderboard(leaderboard)
            print(f"✅ Updated leaderboard in MongoDB ({len(leaderboard)} entries)")
        
        # Save statistics to MongoDB
        self.db.update_statistics(stats)
        print("✅ Updated statistics in MongoDB")
        
        # Save individual vehicle stats
        for vehicle_id, record in self.vehicle_records.items():
            vehicle_stats = {
                'vehicleId': vehicle_id,
                'totalEvents': len(record['events']),
                'averageSpeed': sum(record['speeds']) / len(record['speeds']) if record['speeds'] else 0,
                'maxSpeed': max(record['speeds']) if record['speeds'] else 0,
                'firstSeen': record['first_seen'],
                'lastSeen': record['last_seen']
            }
            self.db.update_vehicle_stats(vehicle_id, vehicle_stats)
        print(f"✅ Updated {len(self.vehicle_records)} vehicle records in MongoDB")
        
        # Print summary
        print("\n" + "="*50)
        print("PROCESSING SUMMARY")
        print("="*50)
        print(f"Total Vehicles: {stats['totalVehicles']}")
        print(f"Total Events: {stats['totalEvents']}")
        print(f"Safe Drivers: {stats['safeCount']} ({stats['safetyRate']}%)")
        print(f"Violations: {stats['violationCount']}")
        print(f"Average Speed: {stats['averageSpeed']} km/h")
        print(f"Speed Limit: {stats['speedLimit']} km/h")
        print(f"Total Fines: ${stats['totalFines']}")
        print(f"Total Rewards: {stats['totalRewards']} points")
        print(f"Reward Pool: ${stats['rewardPool']}")
        print("="*50)


def main():
    """Main entry point"""
    
    parser = argparse.ArgumentParser(description='Traffic Monitoring System')
    parser.add_argument(
        '--video',
        type=str,
        default='cars.mp4',
        help='Path to input video file'
    )
    parser.add_argument(
        '--speed-limit',
        type=float,
        default=70.0,
        help='Speed limit in km/h'
    )
    parser.add_argument(
        '--output',
        type=str,
        default='output',
        help='Output directory for results'
    )
    parser.add_argument(
        '--show',
        action='store_true',
        help='Show video window during processing'
    )
    
    args = parser.parse_args()
    
    print("="*50)
    print("TRAFFIC MONITORING SYSTEM")
    print("="*50)
    
    # Initialize system
    system = TrafficMonitoringSystem(
        video_path=args.video,
        speed_limit=args.speed_limit,
        output_dir=args.output,
        show_video=args.show
    )
    
    # Process video
    system.process_video()
    
    # Save results
    system.save_results()
    
    print("\nProcessing complete! ✅")


if __name__ == '__main__':
    main()

