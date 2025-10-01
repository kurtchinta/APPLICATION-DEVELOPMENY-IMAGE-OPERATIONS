#!/bin/bash

echo "===================================================="
echo "CSC Image Processing Desktop Application Setup"
echo "===================================================="
echo ""

echo "📦 Setting up the backend (FastAPI)..."
echo ""
cd activity/Back-end

echo "Installing Python dependencies..."
pip install -r requirements.txt
if [ $? -ne 0 ]; then
    echo "❌ Error installing Python dependencies"
    exit 1
fi

echo "✅ Backend setup complete!"
echo ""

echo "📱 Setting up the frontend (Electron)..."
echo ""
cd ../CSC-Activity

echo "Installing Node.js dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error installing Node.js dependencies"
    exit 1
fi

echo "✅ Frontend setup complete!"
echo ""

echo "🎉 Setup completed successfully!"
echo ""
echo "🚀 To start the application:"
echo ""
echo "1. Start the backend server:"
echo "   cd activity/Back-end"
echo "   python -m uvicorn main:app --reload"
echo ""
echo "2. Start the desktop app (in a new terminal):"
echo "   cd activity/CSC-Activity"
echo "   npm start"
echo ""
echo "📚 For detailed instructions, see README.md"
echo ""