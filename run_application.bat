@echo off
echo Starting CSC Advanced Image Processing Desktop Application...
echo.

REM Check if virtual environment exists
if not exist ".venv\Scripts\python.exe" (
    echo Error: Virtual environment not found!
    echo Please run setup.bat first to install dependencies.
    pause
    exit /b 1
)

echo Activating Python virtual environment...
call .venv\Scripts\activate.bat

echo Starting FastAPI backend server...
cd activity\Back-end
start "FastAPI Server" python start_server.py

echo Waiting for server to start...
timeout /t 3 /nobreak > nul

echo Starting Electron desktop application...
cd ..\CSC-Activity
start "CSC Desktop App" npm start

echo.
echo Application started successfully!
echo.
echo The FastAPI server is running at: http://localhost:8000
echo The Electron desktop app should open automatically.
echo.
echo To stop the application:
echo - Close the Electron window
echo - Close the FastAPI server window
echo.
pause