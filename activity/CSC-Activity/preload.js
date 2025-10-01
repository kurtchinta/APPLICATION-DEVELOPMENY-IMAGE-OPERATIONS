const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
    // File operations
    invokeProcess: (formDataObj) => ipcRenderer.invoke('process-image', formDataObj),
    
    // Dialog operations
    showErrorDialog: (title, content) => ipcRenderer.invoke('show-error-dialog', title, content),
    showInfoDialog: (title, content) => ipcRenderer.invoke('show-info-dialog', title, content),
    saveFileDialog: (defaultPath) => ipcRenderer.invoke('save-file-dialog', defaultPath),
    
    // Menu event listeners
    onFileSelected: (callback) => ipcRenderer.on('file-selected', callback),
    onBatchFilesSelected: (callback) => ipcRenderer.on('batch-files-selected', callback),
    onSaveProcessedImage: (callback) => ipcRenderer.on('save-processed-image', callback),
    onResetSettings: (callback) => ipcRenderer.on('reset-settings', callback),
    onProcessImage: (callback) => ipcRenderer.on('process-image', callback),
    onProcessBatch: (callback) => ipcRenderer.on('process-batch', callback),
    
    // Remove event listeners
    removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel),
    
    // Platform info
    platform: process.platform,
    
    // Version info
    versions: {
        node: process.versions.node,
        chrome: process.versions.chrome,
        electron: process.versions.electron
    }
});