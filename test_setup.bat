@echo off
echo Testing CSC Application Setup...
echo.

REM Test 1: Check virtual environment
echo [1/6] Checking Python virtual environment...
if exist ".venv\Scripts\python.exe" (
    echo ✅ Virtual environment found
) else (
    echo ❌ Virtual environment not found
    echo Please run setup.bat first
    exit /b 1
)

REM Test 2: Check Python packages
echo [2/6] Testing Python packages...
call .venv\Scripts\activate.bat
python -c "import cv2, fastapi, uvicorn, numpy, PIL; print('✅ All Python packages imported successfully')" 2>nul
if %errorlevel% neq 0 (
    echo ❌ Python package import failed
    exit /b 1
)

REM Test 3: Check Node modules
echo [3/6] Checking Node.js dependencies...
if exist "activity\CSC-Activity\node_modules" (
    echo ✅ Node.js dependencies found
) else (
    echo ❌ Node.js dependencies not found
    echo Please run: cd activity\CSC-Activity && npm install
    exit /b 1
)

REM Test 4: Check backend files
echo [4/6] Checking backend files...
if exist "activity\Back-end\main.py" (
    if exist "activity\Back-end\image_ops.py" (
        echo ✅ Backend files found
    ) else (
        echo ❌ image_ops.py not found
        exit /b 1
    )
) else (
    echo ❌ main.py not found
    exit /b 1
)

REM Test 5: Check frontend files
echo [5/6] Checking frontend files...
if exist "activity\CSC-Activity\index.html" (
    if exist "activity\CSC-Activity\main.js" (
        echo ✅ Frontend files found
    ) else (
        echo ❌ main.js not found
        exit /b 1
    )
) else (
    echo ❌ index.html not found
    exit /b 1
)

REM Test 6: Test basic Python functionality
echo [6/6] Testing image processing functionality...
cd activity\Back-end
python -c "from image_ops import to_grayscale; import numpy as np; img = np.zeros((100,100,3), dtype=np.uint8); result = to_grayscale(img); print('✅ Image processing test passed')" 2>nul
if %errorlevel% neq 0 (
    echo ❌ Image processing test failed
    exit /b 1
)

cd ..\..

echo.
echo ✅ All tests passed! The application is ready to run.
echo.
echo To start the application, run: run_application.bat
echo.
pause