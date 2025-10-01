from io import BytesIO
from typing import Tuple, Union
import numpy as np
import cv2
from PIL import Image
from skimage.filters import threshold_local
import base64


# Load image from bytes into OpenCV BGR format
def load_image_bytes(data: bytes) -> np.ndarray:
    arr = np.frombuffer(data, np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_UNCHANGED)
    if img is None:
        raise ValueError('Could not decode image')
    return img


# Convert back to bytes (JPEG)
def image_to_bytes(img: np.ndarray, ext='.jpg', quality=90) -> bytes:
    # Ensure image is in proper format for encoding
    if len(img.shape) == 2:  # Grayscale
        img = cv2.cvtColor(img, cv2.COLOR_GRAY2BGR)
    
    ok, buf = cv2.imencode(ext, img, [int(cv2.IMWRITE_JPEG_QUALITY), quality])
    if not ok:
        raise ValueError('Encoding failed')
    return buf.tobytes()


# === BASIC OPERATIONS ===
def to_grayscale(img: np.ndarray) -> np.ndarray:
    if len(img.shape) == 3:
        return cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    return img


def flip_image(img: np.ndarray, mode: int = 1) -> np.ndarray:
    """Flip: 0 vertical, 1 horizontal, -1 both"""
    return cv2.flip(img, mode)


def crop_image(img: np.ndarray, x: int, y: int, w: int, h: int) -> np.ndarray:
    """Crop: (x,y,w,h)"""
    h_img, w_img = img.shape[:2]
    x0 = max(0, x)
    y0 = max(0, y)
    x1 = min(w_img, x + w)
    y1 = min(h_img, y + h)
    return img[y0:y1, x0:x1]


# === ARITHMETIC OPERATIONS ===
def adjust_brightness(img: np.ndarray, value: int = 50) -> np.ndarray:
    """Add/subtract brightness"""
    M = np.ones(img.shape, dtype="uint8") * abs(value)
    if value >= 0:
        return cv2.add(img, M)
    else:
        return cv2.subtract(img, M)


# === BLURRING OPERATIONS ===
def gaussian_blur(img: np.ndarray, ksize: int = 5) -> np.ndarray:
    k = max(1, (ksize // 2) * 2 + 1)  # Ensure odd number
    return cv2.GaussianBlur(img, (k, k), 0)


def median_blur(img: np.ndarray, ksize: int = 5) -> np.ndarray:
    k = max(1, (ksize // 2) * 2 + 1)  # Ensure odd number
    return cv2.medianBlur(img, k)


def bilateral_filter(img: np.ndarray, d: int = 9, sigma_color: int = 75, sigma_space: int = 75) -> np.ndarray:
    return cv2.bilateralFilter(img, d, sigma_color, sigma_space)


def box_blur(img: np.ndarray, ksize: int = 5) -> np.ndarray:
    return cv2.blur(img, (ksize, ksize))


# === DENOISING ===
def denoise_image(img: np.ndarray) -> np.ndarray:
    """Apply non-local means denoising"""
    if len(img.shape) == 3:
        return cv2.fastNlMeansDenoisingColored(img, None, 6, 6, 7, 21)
    else:
        return cv2.fastNlMeansDenoising(img, None, 6, 7, 21)


# === SHARPENING ===
def sharpen_image(img: np.ndarray) -> np.ndarray:
    """Apply sharpening kernel"""
    kernel_sharpening = np.array([[-1,-1,-1],
                                  [-1, 9,-1],
                                  [-1,-1,-1]])
    return cv2.filter2D(img, -1, kernel_sharpening)


# === THRESHOLDING ===
def threshold_binary(img: np.ndarray, thresh_value: int = 127) -> np.ndarray:
    """Binary thresholding"""
    gray = to_grayscale(img)
    _, thresh = cv2.threshold(gray, thresh_value, 255, cv2.THRESH_BINARY)
    return thresh


def threshold_adaptive(img: np.ndarray, block_size: int = 11, c: int = 2) -> np.ndarray:
    """Adaptive thresholding"""
    gray = to_grayscale(img)
    # Ensure block_size is odd and >= 3
    if block_size % 2 == 0:
        block_size += 1
    block_size = max(3, block_size)
    return cv2.adaptiveThreshold(gray, 255, cv2.ADAPTIVE_THRESH_MEAN_C, cv2.THRESH_BINARY, block_size, c)


def threshold_otsu(img: np.ndarray) -> np.ndarray:
    """Otsu's thresholding"""
    gray = to_grayscale(img)
    _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    return thresh


def threshold_local_skimage(img: np.ndarray, block_size: int = 25, offset: int = 15) -> np.ndarray:
    """Local thresholding using skimage"""
    gray = to_grayscale(img)
    T = threshold_local(gray, block_size, offset=offset, method="gaussian")
    thresh = (gray > T).astype("uint8") * 255
    return thresh


# === MORPHOLOGICAL OPERATIONS ===
def morphology_erosion(img: np.ndarray, kernel_size: int = 5, iterations: int = 1) -> np.ndarray:
    """Erosion operation"""
    kernel = np.ones((kernel_size, kernel_size), np.uint8)
    return cv2.erode(img, kernel, iterations=iterations)


def morphology_dilation(img: np.ndarray, kernel_size: int = 5, iterations: int = 1) -> np.ndarray:
    """Dilation operation"""
    kernel = np.ones((kernel_size, kernel_size), np.uint8)
    return cv2.dilate(img, kernel, iterations=iterations)


def morphology_opening(img: np.ndarray, kernel_size: int = 5) -> np.ndarray:
    """Opening operation (erosion followed by dilation)"""
    kernel = np.ones((kernel_size, kernel_size), np.uint8)
    return cv2.morphologyEx(img, cv2.MORPH_OPEN, kernel)


def morphology_closing(img: np.ndarray, kernel_size: int = 5) -> np.ndarray:
    """Closing operation (dilation followed by erosion)"""
    kernel = np.ones((kernel_size, kernel_size), np.uint8)
    return cv2.morphologyEx(img, cv2.MORPH_CLOSE, kernel)


# === EDGE DETECTION ===
def canny_edge_detection(img: np.ndarray, low_threshold: int = 50, high_threshold: int = 150) -> np.ndarray:
    """Canny edge detection"""
    gray = to_grayscale(img)
    return cv2.Canny(gray, low_threshold, high_threshold)


def auto_canny(img: np.ndarray) -> np.ndarray:
    """Auto Canny edge detection with optimal thresholds"""
    gray = to_grayscale(img)
    blurred_img = cv2.blur(gray, ksize=(5,5))
    med_val = np.median(gray)
    lower = int(max(0, 0.66 * med_val))
    upper = int(min(255, 1.33 * med_val))
    edges = cv2.Canny(gray, threshold1=lower, threshold2=upper)
    return edges


# === BITWISE OPERATIONS ===
def create_mask_demo(img: np.ndarray) -> np.ndarray:
    """Create a simple geometric mask for demonstration"""
    h, w = img.shape[:2]
    
    # Create square
    square = np.zeros((h, w), np.uint8)
    cv2.rectangle(square, (w//4, h//4), (3*w//4, 3*h//4), 255, -1)
    
    # Create ellipse
    ellipse = np.zeros((h, w), np.uint8)
    cv2.ellipse(ellipse, (w//2, h//2), (w//3, h//3), 0, 0, 360, 255, -1)
    
    # Apply mask to image
    gray = to_grayscale(img)
    masked = cv2.bitwise_and(gray, ellipse)
    return masked


# === MAIN PROCESSING FUNCTION ===
def process_image(data: bytes, ops: dict) -> Tuple[bytes, str]:
    """
    Comprehensive image processing function
    
    ops example:
    {
        "operation": "blur" | "sharpen" | "threshold" | "edge" | "morphology" | etc.,
        "blur_type": "gaussian" | "median" | "bilateral" | "box",
        "blur_ksize": 5,
        "threshold_type": "binary" | "adaptive" | "otsu" | "local",
        "threshold_value": 127,
        "edge_low": 50,
        "edge_high": 150,
        "morph_type": "erosion" | "dilation" | "opening" | "closing",
        "kernel_size": 5,
        "brightness": 50,
        "flip": 1,
        "crop": [x,y,w,h]
    }
    """
    try:
        img = load_image_bytes(data)
        original_img = img.copy()
        
        # Apply crop first if specified
        if 'crop' in ops and isinstance(ops['crop'], (list, tuple)) and len(ops['crop']) == 4:
            x, y, w, h = ops['crop']
            img = crop_image(img, int(x), int(y), int(w), int(h))
        
        # Apply flip if specified
        if 'flip' in ops and ops['flip'] != '':
            mode = int(ops['flip'])
            img = flip_image(img, mode)
        
        # Apply brightness adjustment
        if 'brightness' in ops and ops['brightness'] != '':
            brightness_val = int(ops['brightness'])
            if brightness_val != 0:
                img = adjust_brightness(img, brightness_val)
        
        # Apply main operation
        operation = ops.get('operation', '')
        
        if operation == 'blur':
            blur_type = ops.get('blur_type', 'gaussian')
            ksize = int(ops.get('blur_ksize', 5))
            
            if blur_type == 'gaussian':
                img = gaussian_blur(img, ksize)
            elif blur_type == 'median':
                img = median_blur(img, ksize)
            elif blur_type == 'bilateral':
                img = bilateral_filter(img)
            elif blur_type == 'box':
                img = box_blur(img, ksize)
                
        elif operation == 'sharpen':
            img = sharpen_image(img)
            
        elif operation == 'threshold':
            threshold_type = ops.get('threshold_type', 'binary')
            
            if threshold_type == 'binary':
                thresh_val = int(ops.get('threshold_value', 127))
                img = threshold_binary(img, thresh_val)
            elif threshold_type == 'adaptive':
                block_size = int(ops.get('block_size', 11))
                c = int(ops.get('c_value', 2))
                img = threshold_adaptive(img, block_size, c)
            elif threshold_type == 'otsu':
                img = threshold_otsu(img)
            elif threshold_type == 'local':
                block_size = int(ops.get('block_size', 25))
                offset = int(ops.get('offset', 15))
                img = threshold_local_skimage(img, block_size, offset)
                
        elif operation == 'edge':
            if ops.get('edge_type') == 'auto':
                img = auto_canny(img)
            else:
                low = int(ops.get('edge_low', 50))
                high = int(ops.get('edge_high', 150))
                img = canny_edge_detection(img, low, high)
                
        elif operation == 'morphology':
            morph_type = ops.get('morph_type', 'erosion')
            kernel_size = int(ops.get('kernel_size', 5))
            iterations = int(ops.get('iterations', 1))
            
            if morph_type == 'erosion':
                img = morphology_erosion(img, kernel_size, iterations)
            elif morph_type == 'dilation':
                img = morphology_dilation(img, kernel_size, iterations)
            elif morph_type == 'opening':
                img = morphology_opening(img, kernel_size)
            elif morph_type == 'closing':
                img = morphology_closing(img, kernel_size)
                
        elif operation == 'grayscale':
            img = to_grayscale(img)
            
        elif operation == 'denoise':
            img = denoise_image(img)
            
        elif operation == 'mask':
            img = create_mask_demo(img)
        
        # Convert result back to bytes
        out_bytes = image_to_bytes(img)
        return out_bytes, 'image/jpeg'
        
    except Exception as e:
        # Return original image if processing fails
        out_bytes = image_to_bytes(original_img if 'original_img' in locals() else load_image_bytes(data))
        return out_bytes, 'image/jpeg'