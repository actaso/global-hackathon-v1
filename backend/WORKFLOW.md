# Complete Workflow Guide

## Overview

This document describes the complete workflow for processing traffic video and serving results to the frontend.

## System Flow

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐     ┌──────────┐
│  cars.mp4   │ --> │   main.py    │ --> │   output/   │ --> │  API     │
│   (Input)   │     │  (Process)   │     │   (JSON)    │     │ Server   │
└─────────────┘     └──────────────┘     └─────────────┘     └──────────┘
                            │                                        │
                            ↓                                        ↓
                    ┌──────────────┐                         ┌──────────┐
                    │   detector   │                         │ Frontend │
                    │plate_reader  │                         │   App    │
                    └──────────────┘                         └──────────┘
```

## Step-by-Step Process

### 1. Video Processing

**Input**: `cars.mp4` (traffic video)

**Process**:
1. Open video file with OpenCV
2. For each frame:
   - Detect vehicles using YOLO
   - Track vehicles across frames
   - Calculate speed from movement
   - Read license plates (periodically)
   - Record violations/safe driving
3. Generate annotated output video

**Output**: 
- `output/processed_video.mp4` (annotated video)
- Vehicle detection and tracking data

### 2. Data Generation

**Process**:
1. Aggregate vehicle data
2. Calculate scores:
   - Safe driving (≤70 km/h): +10 points
   - Violations (>70 km/h): Fine based on overspeed
3. Generate leaderboard rankings
4. Calculate overall statistics

**Output**:
- `output/traffic_events.json` - All traffic events
- `output/leaderboard.json` - Ranked drivers
- `output/statistics.json` - System statistics

### 3. API Service

**Process**:
1. Load generated JSON files
2. Serve data via REST API endpoints
3. Enable CORS for frontend access

**Endpoints**:
```
GET /api/health              → System status
GET /api/events              → All traffic events
GET /api/events/latest       → Recent events
GET /api/leaderboard         → Full leaderboard
GET /api/leaderboard/top/:n  → Top N drivers
GET /api/statistics          → System stats
GET /api/vehicle/:id         → Vehicle details
GET /api/video               → Processed video
GET /api/summary             → Complete summary
```

### 4. Frontend Integration

**Process**:
1. Frontend polls API endpoints
2. Display real-time traffic events
3. Show leaderboard updates
4. Display statistics and charts

## Data Structures

### Traffic Event
```json
{
  "id": "event-DL-07-AB-1234-1728123456",
  "vehicleId": "DL-07-AB-1234",
  "speed": 65.3,
  "maxSpeed": 72.1,
  "speedLimit": 70,
  "timestamp": "2025-10-05T12:30:45.123Z",
  "location": "Highway-Monitor-01",
  "isSafe": true,
  "points": 10,
  "fine": 0,
  "dataPoints": 45
}
```

### Leaderboard Entry
```json
{
  "rank": 1,
  "vehicleId": "DL-07-AB-1234",
  "points": 120,
  "safeEvents": 12,
  "totalEvents": 14,
  "safetyRate": 85.7
}
```

### Statistics
```json
{
  "totalVehicles": 25,
  "totalEvents": 145,
  "safeCount": 120,
  "violationCount": 25,
  "safetyRate": 82.8,
  "averageSpeed": 66.5,
  "speedLimit": 70,
  "totalFines": 2500.00,
  "totalRewards": 1200,
  "rewardPool": 1380.00
}
```

## Scoring System

### Safe Driving Rewards
- Speed ≤ Speed Limit: **+10 points**
- Points can be redeemed for rewards:
  - 100 points → Gift Card
  - 250 points → Movie Tickets
  - 500 points → Concert Tickets

### Speeding Fines
- Speed > Speed Limit: **Fine**
- Fine calculation: `$50 + ($2 × km/h over limit)`
- Maximum fine: **$200**
- Example: 85 km/h in 70 km/h zone = $50 + ($2 × 15) = **$80**

### Reward Pool
- All fines collected go into reward pool
- Drivers redeem points from this pool
- System is self-sustaining

## Technical Details

### Vehicle Detection (YOLO)
- **Model**: YOLOv8n (nano)
- **Classes**: Cars, trucks, buses, motorcycles
- **Confidence**: 0.5 threshold
- **Tracking**: Centroid-based with distance matching
- **FPS**: 15-30 depending on hardware

### Speed Estimation
- **Method**: Pixel displacement over time
- **Calibration**: Pixel-to-meter ratio
- **Correction**: Perspective correction based on Y position
- **Smoothing**: Exponential moving average
- **Minimum**: 10 frames of tracking required

### License Plate Recognition
- **Library**: EasyOCR
- **Languages**: English
- **Preprocessing**: Grayscale, denoise, threshold
- **Validation**: Pattern matching and format checks
- **Fallback**: Mock plates based on vehicle ID
- **Frequency**: Every 15 frames (optimization)

## Running the Complete System

### Option 1: Quick Start (Recommended)
```bash
cd backend
./run.sh
```

This handles everything automatically.

### Option 2: Manual Step-by-Step
```bash
# 1. Setup environment
cd backend
python3 -m venv venv
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Verify setup
python test_setup.py

# 4. Process video
python main.py --video cars.mp4 --speed-limit 70

# 5. Start API server
python api_server.py

# 6. (In another terminal) Start frontend
cd ../app
npm install
npm run dev
```

### Option 3: Custom Configuration
```bash
# Process with custom settings
python main.py \
  --video cars.mp4 \
  --speed-limit 80 \
  --output custom_output \
  --show

# Start API with custom port
FLASK_APP=api_server.py flask run --port 5001
```

## Monitoring and Debugging

### Check Processing Progress
While `main.py` is running, you'll see:
```
Progress: 450/1500 (30.0%) @ 25.3 fps
Progress: 900/1500 (60.0%) @ 24.8 fps
```

### Check Output Files
```bash
ls -lh output/
# Should show:
# - traffic_events.json
# - leaderboard.json
# - statistics.json
# - processed_video.mp4
```

### Test API
```bash
# Health check
curl http://localhost:5000/api/health

# Get summary
curl http://localhost:5000/api/summary | jq
```

### View Logs
```bash
# Processing logs
python main.py 2>&1 | tee processing.log

# API logs
python api_server.py 2>&1 | tee api.log
```

## Performance Optimization

### For Faster Processing
1. **Use GPU**: Set `gpu=True` in PlateReader
2. **Skip Plate Reading**: Reduces processing by ~40%
3. **Lower Frame Rate**: Process every Nth frame
4. **Reduce Resolution**: Resize frames before processing

### For Better Accuracy
1. **Higher Confidence**: Increase detector threshold
2. **Longer Tracking**: Increase minimum track length
3. **More Calibration**: Adjust pixel-to-meter ratio
4. **Better Video Quality**: Use higher resolution input

## Troubleshooting

### Issue: Low FPS
- **Solution**: Reduce video resolution or use GPU

### Issue: Incorrect Speeds
- **Solution**: Calibrate pixel-to-meter ratio for your video

### Issue: No Plates Detected
- **Solution**: Plates might be too small/blurry. System uses mock plates as fallback

### Issue: Memory Error
- **Solution**: Process shorter videos or reduce frame rate

### Issue: YOLO Model Download Fails
- **Solution**: Download manually from Ultralytics

## Next Steps

After processing is complete:

1. ✅ Check output files in `output/`
2. ✅ Start API server: `python api_server.py`
3. ✅ Test endpoints: `curl http://localhost:5000/api/summary`
4. ✅ Configure frontend to use API
5. ✅ Deploy (optional)

## Production Deployment

### Backend
```bash
# Use Gunicorn for production
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 api_server:app
```

### Frontend
```bash
cd ../app
npm run build
npm start
```

### Docker (Optional)
```dockerfile
FROM python:3.10
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "api_server.py"]
```

## Support

For issues or questions:
1. Check logs in `output/` directory
2. Run `python test_setup.py` to verify setup
3. See README.md for detailed documentation
4. Check RULES.md for hackathon guidelines

---

**Happy Coding! 🚗💨**

