# 🖼️ CSC Advanced Image Processing Desktop Application

✅ **FULLY FUNCTIONAL & READY TO USE** ✅

A comprehensive desktop application that integrates OpenCV image processing operations with a modern Electron.js frontend and FastAPI backend.

## � Quick Start

### For First-Time Setup:
1. Run `setup.bat` (Windows) or `setup.sh` (Linux/Mac)
2. Run `run_application.bat` to start the full application

### For Daily Use:
- Simply run `run_application.bat` to start both backend and frontend

The application will open automatically with:
- Backend server at: `http://localhost:8000`  
- Desktop app with modern image processing interface

## �📋 Project Overview

This project demonstrates the integration of computer vision techniques learned in laboratory activities into a fully functional desktop application. Students will understand both the theoretical concepts and practical implementation of image processing algorithms.

### 🏗️ Architecture

- **Frontend**: Electron.js Desktop Application with modern UI/UX
- **Backend**: FastAPI Python server with comprehensive OpenCV operations
- **Communication**: RESTful API with JSON data exchange
- **Processing**: Real-time image processing with visual feedback

## 🎯 Learning Objectives

Students will learn and implement:

1. **Desktop Application Development**: Using Electron.js for cross-platform apps
2. **API Development**: Creating robust RESTful APIs with FastAPI
3. **Computer Vision**: Implementing OpenCV operations for real-world applications
4. **Software Architecture**: Designing modular, scalable applications
5. **UI/UX Design**: Creating intuitive interfaces for technical applications

## 🔧 Technical Features

### **Image Processing Operations**

#### 🎨 **Basic Operations**
- Grayscale conversion
- Brightness adjustment (-100 to +100)
- Image flipping (horizontal, vertical, both)
- Crop with custom coordinates

#### 🌫️ **Blur and Filtering**
- **Gaussian Blur**: Smooth blur with adjustable kernel size
- **Median Blur**: Noise reduction while preserving edges
- **Bilateral Filter**: Edge-preserving smoothing
- **Box Blur**: Simple averaging filter

#### ✨ **Image Enhancement**
- **Sharpening**: Enhance image details and edges
- **Denoising**: Remove noise using Non-Local Means algorithm

#### 🎯 **Thresholding**
- **Binary Threshold**: Custom threshold values (0-255)
- **Adaptive Threshold**: Automatically adjust to local image characteristics
- **Otsu's Threshold**: Optimal threshold selection algorithm
- **Local Threshold**: Scikit-image local adaptive thresholding

#### 🔄 **Morphological Operations**
- **Erosion**: Shrink white regions
- **Dilation**: Expand white regions  
- **Opening**: Remove small noise (erosion → dilation)
- **Closing**: Fill small gaps (dilation → erosion)

#### 🔍 **Edge Detection**
- **Canny Edge Detection**: Manual threshold control
- **Auto Canny**: Automatically calculated optimal thresholds

#### 🎭 **Advanced Operations**
- **Geometric Masking**: Demonstration of bitwise operations
- **Batch Processing**: Apply operations to multiple images
- **Export Options**: Save results in multiple formats

## 📁 Project Structure

```
CSC/
├── csc.ipynb                          # Main Jupyter notebook with demonstrations
├── activity/
│   ├── Back-end/                      # FastAPI backend server
│   │   ├── main.py                    # FastAPI application with all endpoints
│   │   ├── image_ops.py               # Comprehensive OpenCV operations
│   │   └── requirements.txt           # Python dependencies
│   └── CSC-Activity/                  # Electron desktop application
│       ├── index.html                 # Modern UI with comprehensive controls
│       ├── main.js                    # Electron main process with menu system
│       ├── renderer.js                # Frontend logic and API communication
│       ├── preload.js                 # Secure IPC communication
│       └── package.json               # Node.js dependencies and build scripts
└── README.md                          # This comprehensive guide
```

## � Detailed File Functions

### 🖥️ **Frontend Application (`CSC-Activity/`)**

#### **`index.html`** - Main User Interface
- **Purpose**: Responsive HTML5 UI with modern dark theme
- **Key Features**:
  - Drag-and-drop file upload area with visual feedback
  - Side-by-side image comparison (original vs processed)
  - Dynamic parameter control panels with sliders and inputs
  - Operation selection dropdown with categorized options
  - Batch processing interface for multiple images
  - Export options (PNG, JPG, PDF reports)
  - Progress indicators and loading states
- **UI Components**: File upload, image preview, control panels, export buttons
- **Styling**: CSS Grid layout, responsive design, dark theme with accent colors

#### **`main.js`** - Electron Main Process
- **Purpose**: Application lifecycle management and window creation
- **Key Functions**:
  - `createWindow()`: Creates main application window with security settings
  - Window management (minimize, maximize, close)
  - Menu bar creation with File, Edit, View, Help menus
  - Security configuration (disable node integration, enable context isolation)
  - Application event handling (ready, window-all-closed, activate)
  - Development tools integration for debugging
- **Security**: Implements secure defaults for Electron applications

#### **`renderer.js`** - Frontend Logic & API Communication
- **Purpose**: Core application logic and user interaction handling
- **Key Functions**:
  - `handleFileUpload()`: Processes uploaded images with validation
  - `processImage()`: Sends API requests to backend with parameters
  - `updateParameterControls()`: Dynamically shows/hides operation-specific controls
  - `displayResults()`: Updates UI with processed images
  - `handleBatchProcessing()`: Manages multiple image processing
  - `exportResults()`: Handles image downloads and PDF generation
  - `validateImageFile()`: Ensures uploaded files are valid images
- **API Integration**: RESTful communication with FastAPI backend
- **Error Handling**: User-friendly error messages and fallback behaviors

#### **`preload.js`** - Secure IPC Bridge
- **Purpose**: Secure communication between main and renderer processes
- **Key Functions**:
  - `exposeElectronAPI()`: Exposes safe APIs to renderer process
  - File system access controls
  - Security validation for IPC communications
  - Context isolation enforcement
- **Security**: Prevents direct Node.js access from renderer process

#### **`package.json`** - Project Configuration
- **Purpose**: Node.js project configuration and dependency management
- **Key Sections**:
  - **Dependencies**: Electron 27.0.0, development tools
  - **Scripts**: `start`, `build`, `test`, `package` commands
  - **Main Entry**: Points to `main.js`
  - **Build Configuration**: Electron-builder settings for packaging
  - **Metadata**: Application name, version, description, author

### ⚙️ **Backend Server (`Back-end/`)**

#### **`main.py`** - FastAPI Application Server
- **Purpose**: RESTful API server with comprehensive image processing endpoints
- **Key Endpoints**:
  - `POST /process`: Single image processing with operation parameters
  - `POST /batch_process`: Multiple image processing with shared parameters
  - `GET /operations`: Returns list of available operations with parameters
  - `GET /`: API status and health check
- **Key Functions**:
  - `startup_event()`: Server initialization and logging setup
  - `process_single_image()`: Handles individual image processing requests
  - `process_multiple_images()`: Manages batch processing workflows
  - `validate_operation()`: Ensures requested operations are available
  - `handle_file_upload()`: Securely processes uploaded image files
- **Features**: CORS middleware, error handling, request validation, logging

#### **`image_ops.py`** - OpenCV Operations Library
- **Purpose**: Comprehensive collection of image processing functions
- **Basic Operations**:
  - `load_image_bytes()`: Convert bytes to OpenCV image format
  - `image_to_bytes()`: Convert OpenCV image to bytes for API response
  - `to_grayscale()`: RGB to grayscale conversion
  - `flip_image()`: Horizontal/vertical image flipping
  - `crop_image()`: Extract image regions with coordinates
- **Blur Operations**:
  - `gaussian_blur()`: Gaussian kernel smoothing with configurable sigma
  - `median_blur()`: Noise reduction preserving edges
  - `bilateral_filter()`: Edge-preserving smoothing filter
  - `box_blur()`: Simple averaging filter
- **Enhancement Operations**:
  - `adjust_brightness()`: Linear brightness adjustment (-100 to +100)
  - `sharpen_image()`: Multiple sharpening kernels (standard, strong, edge)
  - `denoise_image()`: Non-Local Means denoising algorithm
- **Thresholding Operations**:
  - `threshold_binary()`: Simple binary thresholding
  - `threshold_adaptive()`: Adaptive mean-based thresholding
  - `threshold_otsu()`: Otsu's optimal threshold selection
  - `threshold_local_skimage()`: Local adaptive thresholding using scikit-image
- **Edge Detection**:
  - `canny_edge_detection()`: Canny edge detector with configurable thresholds
  - `auto_canny()`: Automatic threshold calculation for Canny
- **Morphological Operations**:
  - `morphology_erosion()`: Shrink white regions
  - `morphology_dilation()`: Expand white regions
  - `morphology_opening()`: Noise removal (erosion → dilation)
  - `morphology_closing()`: Gap filling (dilation → erosion)
- **Utility Functions**:
  - `create_mask_demo()`: Geometric masking demonstrations
  - `process_image()`: Main dispatch function for all operations
  - Parameter validation and error handling for all operations

#### **`requirements.txt`** - Python Dependencies
- **Purpose**: Specifies exact versions of required Python packages
- **Key Dependencies**:
  - `fastapi==0.104.1`: High-performance web framework
  - `uvicorn==0.24.0`: ASGI server for FastAPI
  - `opencv-python-headless==4.10.0.84`: Computer vision library (no GUI)
  - `Pillow==10.0.1`: Python Imaging Library for format support
  - `numpy==1.24.3`: Numerical computing (compatible with OpenCV)
  - `scikit-image==0.22.0`: Advanced image processing algorithms
  - `python-multipart==0.0.6`: File upload handling
  - `python-jose==3.3.0`: JWT token handling (if authentication needed)

#### **`start_server.py`** - Server Startup Script
- **Purpose**: Simplified server startup with proper configuration
- **Key Functions**:
  - `setup_environment()`: Configures Python path and imports
  - `start_uvicorn_server()`: Launches server with optimal settings
  - Error handling for common startup issues
  - Development vs production configuration
  - Port and host configuration
- **Features**: Automatic reload in development, proper logging setup

## �🚀 Installation and Setup

### **Prerequisites**

- Python 3.8+ with pip
- Node.js 16+ with npm
- Git for version control

### **Backend Setup (FastAPI)**

1. **Navigate to the backend directory:**
   ```bash
   cd activity/Back-end
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the FastAPI server:**
   ```bash
   python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

4. **Verify server is running:**
   - Open http://localhost:8000/docs for API documentation
   - Test endpoints at http://localhost:8000

### **Frontend Setup (Electron)**

1. **Navigate to the frontend directory:**
   ```bash
   cd activity/CSC-Activity
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the desktop application:**
   ```bash
   npm start
   ```

### **Development Mode**

For development with auto-reload:

```bash
# Backend (Terminal 1)
cd activity/Back-end
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Frontend (Terminal 2)  
cd activity/CSC-Activity
npm run dev
```

## 📱 Application Usage

### **🔧 Basic Workflow**

1. **Launch Application**: Start both backend server and Electron app
2. **Upload Image**: Click upload area or drag & drop an image file
3. **Select Operation**: Choose from the comprehensive list of processing operations
4. **Configure Parameters**: Adjust settings using sliders and dropdowns
5. **Process Image**: Click "Process Image" to apply the operation
6. **Review Results**: Compare original and processed images side-by-side
7. **Download Results**: Save the processed image to your computer

### **📊 Batch Processing**

1. **Enable Batch Mode**: Check "Batch Processing Mode"
2. **Select Multiple Files**: Choose multiple images for processing
3. **Configure Operation**: Set up your desired processing operation
4. **Process All**: Apply the same operation to all selected images
5. **Review Results**: Download individual results or export summary

### **🎨 Advanced Features**

- **Real-time Parameter Adjustment**: See changes with interactive sliders
- **Progress Tracking**: Visual progress bars for processing operations  
- **Error Handling**: Comprehensive error messages and recovery
- **Multiple Export Formats**: JPEG, PNG, and PDF report options
- **Keyboard Shortcuts**: Streamlined workflow with hotkeys
- **Responsive Design**: Adapts to different screen sizes

## 🔬 Technical Implementation

### **Backend API Endpoints**

#### **POST /process**
Process a single image with specified operations
```python
# Request: FormData with image file and operation parameters
# Response: Processed image as binary data
```

#### **POST /batch_process** 
Process multiple images with the same operations
```python
# Request: Multiple files + JSON operations configuration
# Response: JSON with processing results and file paths
```

#### **GET /operations**
Get available processing operations and their parameters
```python
# Response: JSON with categorized operations list
```

### **Frontend Architecture**

- **Electron Main Process**: Window management, menus, file dialogs
- **Renderer Process**: UI logic, image display, API communication
- **Preload Script**: Secure IPC communication between processes
- **Modern UI**: CSS Grid, Flexbox, and responsive design patterns

### **Security Considerations**

- **Context Isolation**: Secure communication between processes
- **CORS Protection**: Backend configured for secure origins only
- **Input Validation**: Comprehensive validation for all parameters
- **Error Boundaries**: Graceful handling of processing errors

## 🧪 Testing and Quality Assurance

### **Image Processing Validation**

Each processing operation includes comprehensive testing:

```python
# Test different parameter ranges
# Validate output image quality
# Handle edge cases and error conditions
# Performance benchmarking for large images
```

### **Frontend Testing**

- **UI Responsiveness**: Testing across different screen sizes
- **File Upload**: Various image formats and sizes
- **Error Scenarios**: Network failures, invalid inputs
- **Performance**: Large image handling and memory management

## 🎓 Educational Value

### **Computer Vision Concepts**

Students learn practical implementation of:
- **Convolution Operations**: Understanding kernel-based filtering
- **Morphological Operations**: Shape analysis and feature extraction
- **Edge Detection**: Gradient-based feature identification
- **Thresholding**: Binary image segmentation techniques

### **Software Development Skills**

- **API Design**: RESTful architecture principles
- **Desktop Application Development**: Cross-platform GUI applications
- **Asynchronous Programming**: Handling concurrent operations
- **Error Handling**: Robust application design patterns

### **Modern Development Practices**

- **Version Control**: Git workflow and collaboration
- **Documentation**: Comprehensive code and API documentation
- **Testing**: Unit tests and integration testing
- **Deployment**: Application packaging and distribution

## 📈 Extensions and Future Improvements

### **Stretch Features**

1. **Advanced Operations**:
   - Histogram equalization
   - Color space conversions (HSV, LAB)
   - Fourier transforms
   - Template matching

2. **Machine Learning Integration**:
   - Object detection using pre-trained models
   - Image classification
   - Style transfer operations
   - Facial recognition and analysis

3. **Enhanced UI Features**:
   - Before/after comparison sliders
   - Zoom and pan functionality
   - Undo/redo operation history
   - Custom operation pipelines

4. **Performance Optimizations**:
   - GPU acceleration with OpenCV
   - WebGL-based preview rendering
   - Parallel processing for batch operations
   - Memory-efficient large image handling

5. **Export and Sharing**:
   - Cloud storage integration
   - Social media sharing
   - Animated GIF creation from processing steps
   - Professional PDF reports with analysis

## 🤝 Contributing

Students are encouraged to contribute by:

1. **Adding New Operations**: Implement additional OpenCV functions
2. **UI Improvements**: Enhance user interface and experience
3. **Performance Optimization**: Improve processing speed and efficiency
4. **Documentation**: Add tutorials and examples
5. **Testing**: Create comprehensive test cases

## 📄 License

This project is developed for educational purposes as part of the CSC Computer Vision course. 

## 🙋‍♂️ Support and Resources

- **OpenCV Documentation**: https://docs.opencv.org/
- **FastAPI Documentation**: https://fastapi.tiangolo.com/
- **Electron Documentation**: https://www.electronjs.org/docs/
- **Course Materials**: Available in the course repository

---

**🎯 Learning Outcome**: By completing this project, students will have hands-on experience with modern software development practices while implementing computer vision algorithms in a real-world application context.