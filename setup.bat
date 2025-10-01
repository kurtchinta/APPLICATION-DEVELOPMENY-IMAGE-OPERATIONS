@echo off
echo ====================================================
echo CSC Image Processing Desktop Application Setup
echo ====================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Python is not installed or not in PATH!
    echo Please install Python 3.10+ from https://python.org
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo Creating Python virtual environment...
python -m venv .venv

echo Activating virtual environment...
call .venv\Scripts\activate.bat

echo 📦 Setting up the backend (FastAPI)...
echo.
cd activity\Back-end

echo Installing Python dependencies...
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ❌ Error installing Python dependencies
    pause
    exit /b 1
)

echo ✅ Backend setup complete!
echo.

echo 📱 Setting up the frontend (Electron)...
echo.
cd ..\CSC-Activity

echo Installing Node.js dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Error installing Node.js dependencies
    pause
    exit /b 1
)

echo ✅ Frontend setup complete!
echo.

echo 🎉 Setup completed successfully!
echo.
echo 🚀 To start the application, run: run_application.bat
echo.
echo OR start manually:
echo 1. Activate venv: .venv\Scripts\activate.bat
echo 2. Start the backend server: cd activity\Back-end && python start_server.py
echo 3. Start the desktop app (new terminal): cd activity\CSC-Activity && npm start
echo.
echo 📚 For detailed instructions, see README.md
echo.

pause