// Global variables
let selectedFile = null;
let batchFiles = [];
let processedImageBlob = null;
const API_BASE = 'http://localhost:8000';

// DOM Elements
const fileInput = document.getElementById('file');
const batchFilesInput = document.getElementById('batchFiles');
const batchModeCheckbox = document.getElementById('batchMode');
const selectBatchFilesBtn = document.getElementById('selectBatchFiles');
const batchFilesList = document.getElementById('batchFilesList');
const operationSelect = document.getElementById('operation');
const processBtn = document.getElementById('processBtn');
const resetBtn = document.getElementById('resetBtn');
const batchProcessBtn = document.getElementById('batchProcessBtn');
const downloadBtn = document.getElementById('downloadBtn');
const exportPdfBtn = document.getElementById('exportPdfBtn');
const originalImageContainer = document.getElementById('originalImageContainer');
const processedImageContainer = document.getElementById('processedImageContainer');
const statusDiv = document.getElementById('status');
const progressFill = document.getElementById('progressFill');

// Control groups
const blurControls = document.getElementById('blurControls');
const thresholdControls = document.getElementById('thresholdControls');
const edgeControls = document.getElementById('edgeControls');
const morphologyControls = document.getElementById('morphologyControls');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeRangeSliders();
    updateControlVisibility();
    setupDragAndDrop();
});

function initializeEventListeners() {
    // File selection
    fileInput.addEventListener('change', handleFileSelect);
    if (batchFilesInput) batchFilesInput.addEventListener('change', handleBatchFileSelect);
    
    // Batch mode toggle
    if (batchModeCheckbox) batchModeCheckbox.addEventListener('change', toggleBatchMode);
    if (selectBatchFilesBtn) selectBatchFilesBtn.addEventListener('click', () => batchFilesInput.click());
    
    // Operation selection
    if (operationSelect) operationSelect.addEventListener('change', updateControlVisibility);
    
    // Auto edge toggle
    const autoEdgeCheckbox = document.getElementById('autoEdge');
    if (autoEdgeCheckbox) autoEdgeCheckbox.addEventListener('change', toggleAutoEdge);
    
    // Process buttons
    if (processBtn) processBtn.addEventListener('click', processImage);
    if (batchProcessBtn) batchProcessBtn.addEventListener('click', processBatch);
    if (resetBtn) resetBtn.addEventListener('click', resetSettings);
    
    // Download buttons
    if (downloadBtn) downloadBtn.addEventListener('click', downloadProcessedImage);
    if (exportPdfBtn) exportPdfBtn.addEventListener('click', exportToPDF);
    
    // Threshold type change
    const thresholdTypeSelect = document.getElementById('thresholdType');
    if (thresholdTypeSelect) thresholdTypeSelect.addEventListener('change', updateThresholdControls);
}

function initializeRangeSliders() {
    const rangeInputs = document.querySelectorAll('input[type="range"]');
    rangeInputs.forEach(input => {
        const valueDisplay = document.getElementById(input.id + 'Value') || 
                           document.getElementById(input.id + 'Display');
        if (valueDisplay) {
            // Update display initially
            valueDisplay.textContent = input.value;
            
            // Update display on input change
            input.addEventListener('input', (e) => {
                valueDisplay.textContent = e.target.value;
            });
        }
    });
}

function setupDragAndDrop() {
    const fileUploadArea = document.querySelector('.file-upload');
    if (!fileUploadArea) return;
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        fileUploadArea.addEventListener(eventName, preventDefaults, false);
    });

    ['dragenter', 'dragover'].forEach(eventName => {
        fileUploadArea.addEventListener(eventName, () => {
            fileUploadArea.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        fileUploadArea.addEventListener(eventName, () => {
            fileUploadArea.classList.remove('dragover');
        }, false);
    });

    fileUploadArea.addEventListener('drop', handleDrop, false);
}

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (batchModeCheckbox && batchModeCheckbox.checked) {
        batchFiles = Array.from(files);
        updateBatchFilesList();
    } else if (files.length > 0) {
        handleFileSelect({ target: { files: [files[0]] } });
    }
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        selectedFile = file;
        displayImage(file, originalImageContainer);
        if (processBtn) processBtn.disabled = false;
        showStatus('Image loaded successfully!', 'success');
        
        // Clear processed image
        if (processedImageContainer) {
            processedImageContainer.innerHTML = '<div class="placeholder">Process the image to see results</div>';
        }
        if (downloadBtn) downloadBtn.disabled = true;
        if (exportPdfBtn) exportPdfBtn.disabled = true;
    } else {
        showStatus('Please select a valid image file.', 'error');
    }
}

function handleBatchFileSelect(event) {
    batchFiles = Array.from(event.target.files).filter(file => file.type.startsWith('image/'));
    updateBatchFilesList();
}

function updateBatchFilesList() {
    if (batchFiles.length > 0 && batchFilesList) {
        batchFilesList.innerHTML = batchFiles.map(file => 
            `<div class="batch-file-item">📷 ${file.name} (${formatFileSize(file.size)})</div>`
        ).join('');
        batchFilesList.classList.remove('hidden');
        if (batchProcessBtn) batchProcessBtn.disabled = false;
    } else if (batchFilesList) {
        batchFilesList.classList.add('hidden');
        if (batchProcessBtn) batchProcessBtn.disabled = true;
    }
}

function toggleBatchMode() {
    const isBatch = batchModeCheckbox && batchModeCheckbox.checked;
    
    if (isBatch) {
        if (selectBatchFilesBtn) selectBatchFilesBtn.style.display = 'block';
        if (processBtn) processBtn.style.display = 'none';
        if (batchProcessBtn) batchProcessBtn.style.display = 'block';
    } else {
        if (selectBatchFilesBtn) selectBatchFilesBtn.style.display = 'none';
        if (processBtn) processBtn.style.display = 'block';
        if (batchProcessBtn) batchProcessBtn.style.display = 'none';
        if (batchFilesList) batchFilesList.classList.add('hidden');
    }
}

function displayImage(file, container) {
    if (!container) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        container.innerHTML = `<img src="${e.target.result}" alt="Image">`;
    };
    reader.readAsDataURL(file);
}

function updateControlVisibility() {
    if (!operationSelect) return;
    
    const operation = operationSelect.value;
    
    // Hide all control groups first
    [blurControls, thresholdControls, edgeControls, morphologyControls].forEach(group => {
        if (group) group.style.display = 'none';
    });
    
    // Show relevant controls based on operation
    switch(operation) {
        case 'blur':
            if (blurControls) blurControls.style.display = 'block';
            break;
        case 'threshold':
            if (thresholdControls) thresholdControls.style.display = 'block';
            updateThresholdControls();
            break;
        case 'edge':
            if (edgeControls) edgeControls.style.display = 'block';
            break;
        case 'morphology':
            if (morphologyControls) morphologyControls.style.display = 'block';
            break;
    }
}

function updateThresholdControls() {
    const thresholdTypeSelect = document.getElementById('thresholdType');
    if (!thresholdTypeSelect) return;
    
    const thresholdType = thresholdTypeSelect.value;
    const thresholdValueGroup = document.getElementById('thresholdValueGroup');
    const blockSizeGroup = document.getElementById('blockSizeGroup');
    
    // Show/hide controls based on threshold type
    switch(thresholdType) {
        case 'binary':
            if (thresholdValueGroup) thresholdValueGroup.style.display = 'block';
            if (blockSizeGroup) blockSizeGroup.style.display = 'none';
            break;
        case 'adaptive':
        case 'local':
            if (thresholdValueGroup) thresholdValueGroup.style.display = 'none';
            if (blockSizeGroup) blockSizeGroup.style.display = 'block';
            break;
        case 'otsu':
            if (thresholdValueGroup) thresholdValueGroup.style.display = 'none';
            if (blockSizeGroup) blockSizeGroup.style.display = 'none';
            break;
    }
}

function toggleAutoEdge() {
    const autoEdgeCheckbox = document.getElementById('autoEdge');
    const manualControls = document.getElementById('manualEdgeControls');
    
    if (autoEdgeCheckbox && manualControls) {
        const isAuto = autoEdgeCheckbox.checked;
        manualControls.style.display = isAuto ? 'none' : 'block';
    }
}

function collectFormData() {
    const formData = new FormData();
    
    // Add the main operation
    if (operationSelect) {
        const operation = operationSelect.value;
        if (operation) {
            formData.append('operation', operation);
        }
        
        // Add operation-specific parameters
        if (operation === 'blur') {
            const blurTypeSelect = document.getElementById('blurType');
            const blurKsizeInput = document.getElementById('blurKsize');
            if (blurTypeSelect) formData.append('blur_type', blurTypeSelect.value);
            if (blurKsizeInput) formData.append('blur_ksize', blurKsizeInput.value);
        }
        
        if (operation === 'threshold') {
            const thresholdTypeSelect = document.getElementById('thresholdType');
            if (thresholdTypeSelect) {
                const thresholdType = thresholdTypeSelect.value;
                formData.append('threshold_type', thresholdType);
                
                if (thresholdType === 'binary') {
                    const thresholdValueInput = document.getElementById('thresholdValue');
                    if (thresholdValueInput) formData.append('threshold_value', thresholdValueInput.value);
                }
                
                if (['adaptive', 'local'].includes(thresholdType)) {
                    const blockSizeInput = document.getElementById('blockSize');
                    if (blockSizeInput) formData.append('block_size', blockSizeInput.value);
                    if (thresholdType === 'adaptive') {
                        formData.append('c_value', '2');
                    } else {
                        formData.append('offset', '15');
                    }
                }
            }
        }
        
        if (operation === 'edge') {
            const autoEdgeCheckbox = document.getElementById('autoEdge');
            if (autoEdgeCheckbox && autoEdgeCheckbox.checked) {
                formData.append('edge_type', 'auto');
            } else {
                const edgeLowInput = document.getElementById('edgeLow');
                const edgeHighInput = document.getElementById('edgeHigh');
                if (edgeLowInput) formData.append('edge_low', edgeLowInput.value);
                if (edgeHighInput) formData.append('edge_high', edgeHighInput.value);
            }
        }
        
        if (operation === 'morphology') {
            const morphTypeSelect = document.getElementById('morphType');
            const kernelSizeInput = document.getElementById('kernelSize');
            const iterationsInput = document.getElementById('iterations');
            
            if (morphTypeSelect) formData.append('morph_type', morphTypeSelect.value);
            if (kernelSizeInput) formData.append('kernel_size', kernelSizeInput.value);
            if (iterationsInput) formData.append('iterations', iterationsInput.value);
        }
    }
    
    // Add basic adjustments
    const brightnessInput = document.getElementById('brightness');
    if (brightnessInput && brightnessInput.value != 0) {
        formData.append('brightness', brightnessInput.value);
    }
    
    const flipSelect = document.getElementById('flip');
    if (flipSelect && flipSelect.value) {
        formData.append('flip', flipSelect.value);
    }
    
    const cropInput = document.getElementById('crop');
    if (cropInput && cropInput.value.trim()) {
        formData.append('crop', cropInput.value.trim());
    }
    
    return formData;
}

async function processImage() {
    if (!selectedFile) {
        showStatus('Please select an image first.', 'error');
        return;
    }
    
    const operation = operationSelect ? operationSelect.value : '';
    if (!operation) {
        showStatus('Please select an operation.', 'error');
        return;
    }
    
    try {
        setProgress(10);
        if (processBtn) processBtn.disabled = true;
        showStatus('Processing image...', 'info');
        
        const formData = collectFormData();
        formData.append('file', selectedFile);
        
        setProgress(30);
        
        const response = await fetch(`${API_BASE}/process`, {
            method: 'POST',
            body: formData
        });
        
        setProgress(70);
        
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }
        
        const blob = await response.blob();
        processedImageBlob = blob;
        
        setProgress(90);
        
        // Display processed image
        if (processedImageContainer) {
            const imageUrl = URL.createObjectURL(blob);
            processedImageContainer.innerHTML = `<img src="${imageUrl}" alt="Processed Image">`;
        }
        
        setProgress(100);
        showStatus('Image processed successfully!', 'success');
        
        // Enable download buttons
        if (downloadBtn) downloadBtn.disabled = false;
        if (exportPdfBtn) exportPdfBtn.disabled = false;
        
        setTimeout(() => setProgress(0), 1000);
        
    } catch (error) {
        console.error('Processing error:', error);
        showStatus(`Error processing image: ${error.message}`, 'error');
        setProgress(0);
    } finally {
        if (processBtn) processBtn.disabled = false;
    }
}

async function processBatch() {
    if (batchFiles.length === 0) {
        showStatus('Please select batch files first.', 'error');
        return;
    }
    
    const operation = operationSelect ? operationSelect.value : '';
    if (!operation) {
        showStatus('Please select an operation.', 'error');
        return;
    }
    
    try {
        if (batchProcessBtn) batchProcessBtn.disabled = true;
        showStatus(`Processing ${batchFiles.length} images...`, 'info');
        
        // Collect operations as JSON
        const formData = collectFormData();
        const operations = {};
        
        for (const [key, value] of formData.entries()) {
            if (key !== 'file') {
                operations[key] = value;
            }
        }
        
        const batchFormData = new FormData();
        batchFiles.forEach(file => {
            batchFormData.append('files', file);
        });
        batchFormData.append('operations', JSON.stringify(operations));
        
        const response = await fetch(`${API_BASE}/batch_process`, {
            method: 'POST',
            body: batchFormData
        });
        
        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }
        
        const result = await response.json();
        showStatus(`Successfully processed ${result.results.length} images!`, 'success');
        
    } catch (error) {
        console.error('Batch processing error:', error);
        showStatus(`Error in batch processing: ${error.message}`, 'error');
    } finally {
        if (batchProcessBtn) batchProcessBtn.disabled = false;
    }
}

function resetSettings() {
    // Reset form elements
    if (operationSelect) operationSelect.value = '';
    
    const blurTypeSelect = document.getElementById('blurType');
    if (blurTypeSelect) blurTypeSelect.value = 'gaussian';
    
    const blurKsizeInput = document.getElementById('blurKsize');
    if (blurKsizeInput) blurKsizeInput.value = 5;
    
    const thresholdTypeSelect = document.getElementById('thresholdType');
    if (thresholdTypeSelect) thresholdTypeSelect.value = 'binary';
    
    const thresholdValueInput = document.getElementById('thresholdValue');
    if (thresholdValueInput) thresholdValueInput.value = 127;
    
    const blockSizeInput = document.getElementById('blockSize');
    if (blockSizeInput) blockSizeInput.value = 11;
    
    const edgeLowInput = document.getElementById('edgeLow');
    if (edgeLowInput) edgeLowInput.value = 50;
    
    const edgeHighInput = document.getElementById('edgeHigh');
    if (edgeHighInput) edgeHighInput.value = 150;
    
    const autoEdgeCheckbox = document.getElementById('autoEdge');
    if (autoEdgeCheckbox) autoEdgeCheckbox.checked = false;
    
    const morphTypeSelect = document.getElementById('morphType');
    if (morphTypeSelect) morphTypeSelect.value = 'erosion';
    
    const kernelSizeInput = document.getElementById('kernelSize');
    if (kernelSizeInput) kernelSizeInput.value = 5;
    
    const iterationsInput = document.getElementById('iterations');
    if (iterationsInput) iterationsInput.value = 1;
    
    const brightnessInput = document.getElementById('brightness');
    if (brightnessInput) brightnessInput.value = 0;
    
    const flipSelect = document.getElementById('flip');
    if (flipSelect) flipSelect.value = '';
    
    const cropInput = document.getElementById('crop');
    if (cropInput) cropInput.value = '';
    
    // Update range displays
    initializeRangeSliders();
    
    // Update visibility
    updateControlVisibility();
    toggleAutoEdge();
    
    // Clear processed image
    if (processedImageContainer) {
        processedImageContainer.innerHTML = '<div class="placeholder">Process an image to see results</div>';
    }
    
    // Disable buttons
    if (downloadBtn) downloadBtn.disabled = true;
    if (exportPdfBtn) exportPdfBtn.disabled = true;
    
    showStatus('Settings reset to defaults.', 'info');
}

function downloadProcessedImage() {
    if (!processedImageBlob) {
        showStatus('No processed image to download.', 'error');
        return;
    }
    
    const url = URL.createObjectURL(processedImageBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `processed_${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showStatus('Image downloaded successfully!', 'success');
}

function exportToPDF() {
    // This is a simplified PDF export - in a real application,
    // you would use a library like jsPDF
    showStatus('PDF export feature would be implemented here.', 'info');
}

function showStatus(message, type) {
    if (!statusDiv) return;
    
    statusDiv.textContent = message;
    statusDiv.className = `status ${type}`;
    statusDiv.classList.remove('hidden');
    
    // Auto hide after 5 seconds for success/info messages
    if (type !== 'error') {
        setTimeout(() => {
            statusDiv.classList.add('hidden');
        }, 5000);
    }
}

function setProgress(percentage) {
    if (progressFill) {
        progressFill.style.width = `${percentage}%`;
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Error handling for fetch requests
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showStatus('An unexpected error occurred. Please try again.', 'error');
});