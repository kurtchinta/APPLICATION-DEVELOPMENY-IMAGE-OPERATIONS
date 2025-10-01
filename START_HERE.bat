@echo off
title CSC Image Processing App - Launcher
cls
echo.
echo   ██████╗ ███████╗ ██████╗    ██╗███╗   ███╗ █████╗  ██████╗ ███████╗
echo  ██╔════╝ ██╔════╝██╔════╝    ██║████╗ ████║██╔══██╗██╔════╝ ██╔════╝
echo  ██║      ███████╗██║         ██║██╔████╔██║███████║██║  ███╗█████╗  
echo  ██║      ╚════██║██║         ██║██║╚██╔╝██║██╔══██║██║   ██║██╔══╝  
echo  ╚██████╗ ███████║╚██████╗    ██║██║ ╚═╝ ██║██║  ██║╚██████╔╝███████╗
echo   ╚═════╝ ╚══════╝ ╚═════╝    ╚═╝╚═╝     ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝
echo.
echo            Advanced Image Processing Desktop Application
echo                      🎓 Computer Science Course 🎓
echo.
echo ══════════════════════════════════════════════════════════════════════════════
echo.

REM Check if setup is needed
if not exist ".venv\Scripts\python.exe" (
    echo 🔧 First time setup needed...
    echo.
    echo Running setup.bat to install dependencies...
    call setup.bat
    if %errorlevel% neq 0 (
        echo.
        echo ❌ Setup failed! Please check the error messages above.
        pause
        exit /b 1
    )
    echo.
    echo ✅ Setup completed successfully!
    echo.
)

if not exist "activity\CSC-Activity\node_modules" (
    echo 📦 Installing frontend dependencies...
    cd activity\CSC-Activity
    npm install
    cd ..\..
    echo.
)

echo 🚀 Starting CSC Image Processing Application...
echo.
echo ⏳ Please wait while the application loads...
echo.

REM Start the application
call run_application.bat

echo.
echo 👋 Thank you for using CSC Image Processing Application!
echo.
pause