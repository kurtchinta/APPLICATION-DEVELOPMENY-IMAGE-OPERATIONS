#!/usr/bin/env python
"""
Startup script for the FastAPI image processing server.
This ensures proper module importing and server startup.
"""

import uvicorn
import sys
import os

# Add the current directory to Python path to ensure proper imports
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

if __name__ == "__main__":
    # Import main after adding to path
    from main import app
    
    # Start the server
    print("Starting FastAPI server...")
    print(f"Current directory: {current_dir}")
    print(f"Python path: {sys.path[:3]}")
    
    uvicorn.run(
        app, 
        host="0.0.0.0", 
        port=8000, 
        reload=False
    )