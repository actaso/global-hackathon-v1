"""
Simple API server to serve traffic monitoring results to frontend
"""

from flask import Flask, jsonify, send_file
from flask_cors import CORS
import json
from pathlib import Path

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend access

OUTPUT_DIR = Path("output")


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'ok', 'message': 'Traffic Monitoring API is running'})


@app.route('/api/events', methods=['GET'])
def get_events():
    """Get all traffic events"""
    events_file = OUTPUT_DIR / "traffic_events.json"
    
    if not events_file.exists():
        return jsonify({'error': 'No events data available'}), 404
    
    with open(events_file, 'r') as f:
        events = json.load(f)
    
    return jsonify(events)


@app.route('/api/events/latest', methods=['GET'])
def get_latest_events():
    """Get latest 10 traffic events"""
    events_file = OUTPUT_DIR / "traffic_events.json"
    
    if not events_file.exists():
        return jsonify({'error': 'No events data available'}), 404
    
    with open(events_file, 'r') as f:
        events = json.load(f)
    
    # Return latest 10 events
    latest = events[-10:] if len(events) > 10 else events
    latest.reverse()  # Most recent first
    
    return jsonify(latest)


@app.route('/api/leaderboard', methods=['GET'])
def get_leaderboard():
    """Get full leaderboard"""
    leaderboard_file = OUTPUT_DIR / "leaderboard.json"
    
    if not leaderboard_file.exists():
        return jsonify({'error': 'No leaderboard data available'}), 404
    
    with open(leaderboard_file, 'r') as f:
        leaderboard = json.load(f)
    
    return jsonify(leaderboard)


@app.route('/api/leaderboard/top/<int:count>', methods=['GET'])
def get_top_leaderboard(count):
    """Get top N entries from leaderboard"""
    leaderboard_file = OUTPUT_DIR / "leaderboard.json"
    
    if not leaderboard_file.exists():
        return jsonify({'error': 'No leaderboard data available'}), 404
    
    with open(leaderboard_file, 'r') as f:
        leaderboard = json.load(f)
    
    # Return top N
    top = leaderboard[:count]
    
    return jsonify(top)


@app.route('/api/statistics', methods=['GET'])
def get_statistics():
    """Get overall statistics"""
    stats_file = OUTPUT_DIR / "statistics.json"
    
    if not stats_file.exists():
        return jsonify({'error': 'No statistics data available'}), 404
    
    with open(stats_file, 'r') as f:
        stats = json.load(f)
    
    return jsonify(stats)


@app.route('/api/vehicle/<vehicle_id>', methods=['GET'])
def get_vehicle_stats(vehicle_id):
    """Get statistics for a specific vehicle"""
    events_file = OUTPUT_DIR / "traffic_events.json"
    
    if not events_file.exists():
        return jsonify({'error': 'No events data available'}), 404
    
    with open(events_file, 'r') as f:
        events = json.load(f)
    
    # Filter events for this vehicle
    vehicle_events = [e for e in events if e['vehicleId'] == vehicle_id]
    
    if not vehicle_events:
        return jsonify({'error': f'No data found for vehicle {vehicle_id}'}), 404
    
    # Calculate stats
    total_events = len(vehicle_events)
    safe_events = sum(1 for e in vehicle_events if e['isSafe'])
    total_points = sum(e.get('points', 0) for e in vehicle_events)
    total_fines = sum(e.get('fine', 0) for e in vehicle_events)
    avg_speed = sum(e['speed'] for e in vehicle_events) / total_events
    
    stats = {
        'vehicleId': vehicle_id,
        'totalEvents': total_events,
        'safeEvents': safe_events,
        'violations': total_events - safe_events,
        'safetyRate': round((safe_events / total_events) * 100, 1),
        'totalPoints': total_points,
        'totalFines': round(total_fines, 2),
        'averageSpeed': round(avg_speed, 1),
        'events': vehicle_events
    }
    
    return jsonify(stats)


@app.route('/api/video', methods=['GET'])
def get_processed_video():
    """Serve the processed video file"""
    video_file = OUTPUT_DIR / "processed_video.mp4"
    
    if not video_file.exists():
        return jsonify({'error': 'Processed video not available'}), 404
    
    return send_file(video_file, mimetype='video/mp4')


@app.route('/api/summary', methods=['GET'])
def get_summary():
    """Get a complete summary of all data"""
    try:
        # Load all data
        events_file = OUTPUT_DIR / "traffic_events.json"
        leaderboard_file = OUTPUT_DIR / "leaderboard.json"
        stats_file = OUTPUT_DIR / "statistics.json"
        
        summary = {}
        
        if events_file.exists():
            with open(events_file, 'r') as f:
                events = json.load(f)
                summary['recentEvents'] = events[-5:][::-1]  # Last 5, reversed
        
        if leaderboard_file.exists():
            with open(leaderboard_file, 'r') as f:
                leaderboard = json.load(f)
                summary['topDrivers'] = leaderboard[:10]
        
        if stats_file.exists():
            with open(stats_file, 'r') as f:
                summary['statistics'] = json.load(f)
        
        return jsonify(summary)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    print("="*50)
    print("TRAFFIC MONITORING API SERVER")
    print("="*50)
    print("\nAvailable endpoints:")
    print("  GET /api/health            - Health check")
    print("  GET /api/events            - All traffic events")
    print("  GET /api/events/latest     - Latest 10 events")
    print("  GET /api/leaderboard       - Full leaderboard")
    print("  GET /api/leaderboard/top/N - Top N drivers")
    print("  GET /api/statistics        - Overall statistics")
    print("  GET /api/vehicle/<id>      - Vehicle-specific stats")
    print("  GET /api/video             - Processed video")
    print("  GET /api/summary           - Complete summary")
    print("\n" + "="*50)
    print("Starting server on http://localhost:5000")
    print("="*50 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

