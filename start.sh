#!/bin/bash

# Food Delivery - Start Both Frontend and Backend

echo "🚀 Starting Food Delivery Application..."
echo ""

# Function to handle Ctrl+C
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT

# Start Backend
echo "📦 Starting Backend Server..."
cd backend
npm start &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID)"
echo "   Running on: http://localhost:4000"
echo ""

# Wait a moment for backend to start
sleep 3

# Start Frontend
echo "⚛️  Starting Frontend Server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend started (PID: $FRONTEND_PID)"
echo "   Running on: http://localhost:5173"
echo ""

echo "==============================================="
echo "🎉 Application is Ready!"
echo "==============================================="
echo ""
echo "Frontend:  http://localhost:5173"
echo "Backend:   http://localhost:4000"
echo "API:       http://localhost:4000/api"
echo ""
echo "Press Ctrl+C to stop both servers"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
