# 🛠️ Troubleshooting Guide

## Common Issues and Solutions

### 1. Backend Server Won't Start

**Issue**: `ModuleNotFoundError` or `ImportError` when starting the server
**Solution**:
```bash
# Activate virtual environment first
.venv\Scripts\activate.bat  # Windows
# or
source .venv/bin/activate  # Linux/Mac

# Then start server
cd activity/Back-end
python start_server.py
```

**Issue**: `Address already in use` error
**Solution**:
- Another process is using port 8000
- Kill the process: `netstat -ano | findstr :8000` then `taskkill /PID <PID> /F`
- Or change port in `start_server.py`

### 2. Frontend Won't Connect to Backend

**Issue**: CORS errors or connection refused
**Solutions**:
1. Ensure backend server is running at `http://localhost:8000`
2. Check if Windows Firewall is blocking the connection
3. Verify the API_BASE URL in `renderer.js` matches the server address

### 3. Electron App Won't Start

**Issue**: `npm start` fails
**Solutions**:
1. Install dependencies: `cd activity/CSC-Activity && npm install`
2. Update Electron: `npm install electron@latest`
3. Clear npm cache: `npm cache clean --force`

### 4. Image Processing Errors

**Issue**: Images won't process or return errors
**Possible causes**:
1. Unsupported image format (use JPG, PNG, BMP)
2. Image file corrupted
3. Missing OpenCV dependencies

**Solutions**:
1. Try with a different image format
2. Reinstall Python packages: `pip install -r requirements.txt --force-reinstall`

### 5. Virtual Environment Issues

**Issue**: Virtual environment activation fails
**Solutions**:
1. Delete `.venv` folder and run `setup.bat` again
2. Ensure Python is in PATH: `python --version`
3. Use PowerShell as administrator if needed

### 6. Permission Denied Errors

**Issue**: Cannot write files or access directories
**Solutions**:
1. Run as administrator (Windows)
2. Check file/folder permissions
3. Ensure antivirus isn't blocking the application

## 🔧 Manual Setup Steps

If automated setup fails, follow these steps:

### Backend Setup
```bash
# 1. Create virtual environment
python -m venv .venv

# 2. Activate it
.venv\Scripts\activate.bat  # Windows
source .venv/bin/activate   # Linux/Mac

# 3. Install dependencies
cd activity/Back-end
pip install -r requirements.txt

# 4. Test server
python start_server.py
```

### Frontend Setup
```bash
# 1. Install Node.js dependencies
cd activity/CSC-Activity
npm install

# 2. Start application
npm start
```

## 🧪 Testing the Setup

Run the test script to verify everything is working:
```bash
test_setup.bat  # Windows
```

## 📞 Getting Help

If issues persist:

1. **Check the console logs** in both terminal windows
2. **Verify system requirements**:
   - Python 3.10+
   - Node.js 18+
   - Windows 10+ / macOS 10.15+ / Ubuntu 18.04+
3. **Review the error messages** and search for specific error codes
4. **Try running components individually** to isolate the issue

## 🔍 Debug Mode

### Backend Debug
```bash
cd activity/Back-end
python -c "from main import app; print('Backend imports successful')"
```

### Frontend Debug
```bash
cd activity/CSC-Activity
npm run dev  # If available, runs in development mode
```

## ⚡ Quick Fixes

### Reset Everything
```bash
# Delete virtual environment
rmdir /s .venv

# Delete node modules  
rmdir /s activity\CSC-Activity\node_modules

# Run setup again
setup.bat
```

### Check Dependencies
```bash
# Python packages
.venv\Scripts\activate.bat
pip list

# Node packages
cd activity\CSC-Activity
npm list
```