#!/bin/bash

echo "🚀 Starting Evenuo Services..."

# Check if PostgreSQL is running
echo "📊 Checking PostgreSQL..."
if ! pg_isready -h localhost -p 5432 > /dev/null 2>&1; then
    echo "❌ PostgreSQL is not running. Please start PostgreSQL first."
    exit 1
fi
echo "✅ PostgreSQL is running"

# Start Backend
echo ""
echo "🔧 Starting Backend Server..."
cd backend
if [ ! -f .env ]; then
    echo "⚠️  Backend .env not found. Copying from .env.example..."
    cp .env.example .env
fi
npm run dev &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"

# Wait a bit
sleep 2

# Start AI Services
echo ""
echo "🤖 Starting AI Services..."
cd ../ai-services
if [ ! -f .env ]; then
    echo "⚠️  AI Services .env not found. Copying from .env.example..."
    cp .env.example .env
fi
python app.py &
AI_PID=$!
echo "✅ AI Services started (PID: $AI_PID)"

# Wait a bit
sleep 2

# Start Frontend
echo ""
echo "🎨 Starting Frontend..."
cd ../frontend
if [ ! -f .env.local ]; then
    echo "⚠️  Frontend .env.local not found. Copying from .env.local.example..."
    cp .env.local.example .env.local
fi
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "================================================"
echo "✅ All services started successfully!"
echo ""
echo "🌐 Frontend:     http://localhost:3000"
echo "🔧 Backend:      http://localhost:5000"
echo "🤖 AI Services:  http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop all services"
echo "================================================"

# Wait for Ctrl+C
trap "kill $BACKEND_PID $AI_PID $FRONTEND_PID 2>/dev/null; echo ''; echo '👋 All services stopped'; exit" INT
wait
