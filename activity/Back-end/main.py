from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import Response, FileResponse
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from image_ops import process_image
import uvicorn
import json
import tempfile
import os
from typing import Optional

app = FastAPI(title="Image Processing API", description="Desktop Image Processing Application Backend")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Image Processing API is running"}

@app.post('/process')
async def process_image_endpoint(
    file: UploadFile = File(...),
    operation: Optional[str] = Form(None),
    blur_type: Optional[str] = Form(None),
    blur_ksize: Optional[int] = Form(None),
    threshold_type: Optional[str] = Form(None),
    threshold_value: Optional[int] = Form(None),
    block_size: Optional[int] = Form(None),
    c_value: Optional[int] = Form(None),
    offset: Optional[int] = Form(None),
    edge_low: Optional[int] = Form(None),
    edge_high: Optional[int] = Form(None),
    edge_type: Optional[str] = Form(None),
    morph_type: Optional[str] = Form(None),
    kernel_size: Optional[int] = Form(None),
    iterations: Optional[int] = Form(None),
    brightness: Optional[int] = Form(None),
    flip: Optional[int] = Form(None),
    crop: Optional[str] = Form(None)  # crop as 'x,y,w,h'
):
    """
    Process an uploaded image with various OpenCV operations
    """
    try:
        # Read file data
        data = await file.read()
        
        # Build operations dictionary
        ops = {}
        
        if operation:
            ops['operation'] = operation
        if blur_type:
            ops['blur_type'] = blur_type
        if blur_ksize is not None:
            ops['blur_ksize'] = blur_ksize
        if threshold_type:
            ops['threshold_type'] = threshold_type
        if threshold_value is not None:
            ops['threshold_value'] = threshold_value
        if block_size is not None:
            ops['block_size'] = block_size
        if c_value is not None:
            ops['c_value'] = c_value
        if offset is not None:
            ops['offset'] = offset
        if edge_low is not None:
            ops['edge_low'] = edge_low
        if edge_high is not None:
            ops['edge_high'] = edge_high
        if edge_type:
            ops['edge_type'] = edge_type
        if morph_type:
            ops['morph_type'] = morph_type
        if kernel_size is not None:
            ops['kernel_size'] = kernel_size
        if iterations is not None:
            ops['iterations'] = iterations
        if brightness is not None:
            ops['brightness'] = brightness
        if flip is not None:
            ops['flip'] = flip
        if crop:
            try:
                parts = [int(p) for p in crop.split(',')]
                if len(parts) == 4:
                    ops['crop'] = parts
            except Exception:
                pass
        
        # Process the image
        out_bytes, mime = process_image(data, ops)
        
        return Response(content=out_bytes, media_type=mime)
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")

@app.post('/batch_process')
async def batch_process_images(
    files: list[UploadFile] = File(...),
    operations: str = Form(...)  # JSON string of operations
):
    """
    Process multiple images with the same operations
    """
    try:
        ops = json.loads(operations)
        results = []
        
        for file in files:
            data = await file.read()
            out_bytes, mime = process_image(data, ops)
            
            # Save to temporary file and return path
            with tempfile.NamedTemporaryFile(delete=False, suffix='.jpg') as temp_file:
                temp_file.write(out_bytes)
                results.append({
                    'original_name': file.filename,
                    'processed_path': temp_file.name
                })
        
        return {"message": f"Processed {len(results)} images", "results": results}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error in batch processing: {str(e)}")

@app.get('/operations')
async def get_available_operations():
    """
    Get list of available image processing operations
    """
    operations = {
        "basic": [
            {"id": "grayscale", "name": "Convert to Grayscale", "category": "basic"},
            {"id": "brightness", "name": "Adjust Brightness", "category": "basic"},
            {"id": "flip", "name": "Flip Image", "category": "basic"},
            {"id": "crop", "name": "Crop Image", "category": "basic"}
        ],
        "blur": [
            {"id": "gaussian", "name": "Gaussian Blur", "category": "blur"},
            {"id": "median", "name": "Median Blur", "category": "blur"},
            {"id": "bilateral", "name": "Bilateral Filter", "category": "blur"},
            {"id": "box", "name": "Box Blur", "category": "blur"}
        ],
        "enhance": [
            {"id": "sharpen", "name": "Sharpen Image", "category": "enhance"},
            {"id": "denoise", "name": "Denoise Image", "category": "enhance"}
        ],
        "threshold": [
            {"id": "binary", "name": "Binary Threshold", "category": "threshold"},
            {"id": "adaptive", "name": "Adaptive Threshold", "category": "threshold"},
            {"id": "otsu", "name": "Otsu's Threshold", "category": "threshold"},
            {"id": "local", "name": "Local Threshold", "category": "threshold"}
        ],
        "morphology": [
            {"id": "erosion", "name": "Erosion", "category": "morphology"},
            {"id": "dilation", "name": "Dilation", "category": "morphology"},
            {"id": "opening", "name": "Opening", "category": "morphology"},
            {"id": "closing", "name": "Closing", "category": "morphology"}
        ],
        "edge": [
            {"id": "canny", "name": "Canny Edge Detection", "category": "edge"},
            {"id": "auto_canny", "name": "Auto Canny", "category": "edge"}
        ],
        "special": [
            {"id": "mask", "name": "Geometric Mask Demo", "category": "special"}
        ]
    }
    return operations

if __name__ == '__main__':
    uvicorn.run(app, host='0.0.0.0', port=8000)