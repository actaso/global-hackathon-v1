#!/bin/bash

# Traffic Monitoring System - Quick Run Script

echo "🚗 Traffic Monitoring System"
echo "=============================="
echo ""

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
if [ ! -f "venv/.installed" ]; then
    echo "📥 Installing dependencies..."
    pip install --upgrade pip
    pip install -r requirements.txt
    touch venv/.installed
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "🎬 Starting video processing..."
echo ""

# Run the main script
python main.py --video cars.mp4 --speed-limit 70 --output output

echo ""
echo "✅ Processing complete!"
echo ""
echo "📊 Results saved to output/ directory:"
echo "   - traffic_events.json"
echo "   - leaderboard.json"
echo "   - statistics.json"
echo "   - processed_video.mp4"
echo ""

