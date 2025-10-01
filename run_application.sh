#!/bin/bash

echo "Starting CSC Advanced Image Processing Desktop Application..."
echo

# Check if virtual environment exists
if [ ! -f ".venv/bin/python" ]; then
    echo "Error: Virtual environment not found!"
    echo "Please run setup.sh first to install dependencies."
    exit 1
fi

echo "Activating Python virtual environment..."
source .venv/bin/activate

echo "Starting FastAPI backend server..."
cd activity/Back-end
python start_server.py &
BACKEND_PID=$!

echo "Waiting for server to start..."
sleep 3

echo "Starting Electron desktop application..."
cd ../CSC-Activity
npm start &
FRONTEND_PID=$!

echo
echo "Application started successfully!"
echo
echo "The FastAPI server is running at: http://localhost:8000"
echo "The Electron desktop app should open automatically."
echo
echo "To stop the application, press Ctrl+C or close this terminal."
echo

# Wait for user to stop
wait $BACKEND_PID $FRONTEND_PID