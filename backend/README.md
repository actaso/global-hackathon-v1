# Traffic Monitoring Backend

Backend processing system for automated traffic monitoring using YOLO-based vehicle detection, speed estimation, and license plate recognition.

## Features

- 🚗 **Vehicle Detection**: Real-time detection using YOLOv8
- 🏃 **Speed Estimation**: Calculate vehicle speeds from video frames
- 🔢 **License Plate Recognition**: Read plates using EasyOCR
- 📊 **Scoring System**: Reward safe drivers, fine violators
- 📈 **Analytics**: Generate leaderboards and statistics

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Download YOLO Model

The script will automatically download YOLOv8n model on first run.

## Usage

### Basic Usage

Process the default video file:

```bash
python main.py
```

### Custom Options

```bash
python main.py --video cars.mp4 --speed-limit 70 --output output
```

### View Video While Processing

```bash
python main.py --show
```

### All Options

- `--video`: Path to input video file (default: `cars.mp4`)
- `--speed-limit`: Speed limit in km/h (default: `70`)
- `--output`: Output directory (default: `output`)
- `--show`: Show video window during processing

## Output Files

The system generates three JSON files in the output directory:

### 1. `traffic_events.json`
Individual traffic events for each vehicle:
```json
{
  "id": "event-DL-07-AB-1234-123456",
  "vehicleId": "DL-07-AB-1234",
  "speed": 65.3,
  "maxSpeed": 72.1,
  "speedLimit": 70,
  "timestamp": "2025-10-05T12:00:00",
  "location": "Highway-Monitor-01",
  "isSafe": true,
  "points": 10,
  "fine": 0
}
```

### 2. `leaderboard.json`
Rankings of all vehicles:
```json
{
  "rank": 1,
  "vehicleId": "DL-07-AB-1234",
  "points": 50,
  "safeEvents": 5,
  "totalEvents": 5,
  "safetyRate": 100.0
}
```

### 3. `statistics.json`
Overall system statistics:
```json
{
  "totalVehicles": 15,
  "totalEvents": 45,
  "safeCount": 38,
  "violationCount": 7,
  "safetyRate": 84.4,
  "averageSpeed": 66.5,
  "speedLimit": 70,
  "totalFines": 125.50,
  "totalRewards": 380,
  "rewardPool": 87.50
}
```

### 4. `processed_video.mp4`
Annotated video with bounding boxes and speed information

## How It Works

### 1. Vehicle Detection
- Uses YOLOv8 to detect vehicles (cars, trucks, buses, motorcycles)
- Tracks vehicles across frames
- Calculates center positions

### 2. Speed Estimation
- Tracks vehicle movement over time
- Converts pixel displacement to real-world distance
- Applies perspective correction
- Smooths speed estimates using exponential moving average

### 3. License Plate Recognition
- Extracts vehicle regions from frames
- Preprocesses images for better OCR
- Reads plates using EasyOCR
- Validates and formats plate numbers
- Falls back to mock plates if reading fails

### 4. Scoring System
- **Safe Driving** (speed ≤ limit): +10 points
- **Speeding** (speed > limit): Fine = $50 + $2 per km/h over limit (max $200)

## Quick Start

### Process Video (One Command)

```bash
./run.sh
```

This will:
1. Create virtual environment
2. Install dependencies
3. Process the video
4. Generate all output files

### Manual Process

```bash
# Install dependencies
pip install -r requirements.txt

# Process video
python main.py --video cars.mp4 --speed-limit 70

# Start API server
python api_server.py
```

## API Server

After processing the video, you can start the API server to serve results to the frontend:

```bash
python api_server.py
```

Server runs on `http://localhost:5000`

### Available Endpoints

- `GET /api/health` - Health check
- `GET /api/events` - All traffic events
- `GET /api/events/latest` - Latest 10 events
- `GET /api/leaderboard` - Full leaderboard
- `GET /api/leaderboard/top/{N}` - Top N drivers
- `GET /api/statistics` - Overall statistics
- `GET /api/vehicle/{id}` - Vehicle-specific stats
- `GET /api/video` - Processed video file
- `GET /api/summary` - Complete summary

### Example API Calls

```bash
# Get system health
curl http://localhost:5000/api/health

# Get all events
curl http://localhost:5000/api/events

# Get top 5 drivers
curl http://localhost:5000/api/leaderboard/top/5

# Get stats for specific vehicle
curl http://localhost:5000/api/vehicle/DL-07-AB-1234

# Get complete summary
curl http://localhost:5000/api/summary
```

## Architecture

```
backend/
├── main.py              # Main processing script
├── api_server.py        # Flask API server
├── detector.py          # YOLO vehicle detection & tracking
├── plate_reader.py      # License plate recognition
├── cars.mp4            # Input video
├── requirements.txt     # Python dependencies
├── run.sh              # Quick start script
└── output/             # Generated results
    ├── traffic_events.json
    ├── leaderboard.json
    ├── statistics.json
    └── processed_video.mp4
```

## Performance

- Processing speed: ~15-30 FPS (depends on hardware)
- Detection confidence: 0.5 threshold
- Speed estimation: Requires 10+ frames of tracking
- Plate reading: Attempted every 15 frames for efficiency

## Troubleshooting

### YOLO model download fails
```bash
# Manually download
wget https://github.com/ultralytics/assets/releases/download/v0.0.0/yolov8n.pt
```

### EasyOCR model download fails
```bash
# EasyOCR will download on first run
# Ensure stable internet connection
```

### Low detection accuracy
- Adjust `confidence_threshold` in VehicleDetector initialization
- Use higher resolution video
- Ensure good lighting conditions

### Speed estimates seem off
- Calibrate `pixel_to_meter` ratio for your video
- Ensure camera is at fixed position
- Check frame rate of video

## Integration

The output JSON files can be directly consumed by the frontend:

```typescript
// Load traffic events
const events = await fetch('/api/events').then(r => r.json());

// Load leaderboard
const leaderboard = await fetch('/api/leaderboard').then(r => r.json());

// Load statistics  
const stats = await fetch('/api/statistics').then(r => r.json());
```

## License

MIT

