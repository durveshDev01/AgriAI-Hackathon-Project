// For Claude: ai-script.js

// AI Analysis Page Functionality
class AIAnalysisController {
    constructor() {
        this.uploadedFile = null;
        this.analysisResult = null;
        this.pdfData = null;
        this.isAnalyzing = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupDragAndDrop();
    }
    
    bindEvents() {
        // File input and upload button
        const fileInput = document.getElementById('fileInput');
        const uploadBtn = document.getElementById('uploadBtn');
        const uploadArea = document.getElementById('uploadArea');
        
        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Change image button
        const changeImageBtn = document.getElementById('changeImageBtn');
        changeImageBtn?.addEventListener('click', () => this.resetUpload());
        
        // Diagnose button
        const diagnoseBtn = document.getElementById('diagnoseBtn');
        diagnoseBtn?.addEventListener('click', () => this.startAnalysis());
        
        // PDF actions
        const openPdfBtn = document.getElementById('openPdfBtn');
        const downloadPdfBtn = document.getElementById('downloadPdfBtn');
        const discardPdfBtn = document.getElementById('discardPdfBtn');
        const closePdfBtn = document.getElementById('closePdfBtn');
        
        openPdfBtn?.addEventListener('click', () => this.openPDFModal());
        downloadPdfBtn?.addEventListener('click', () => this.downloadPDF());
        discardPdfBtn?.addEventListener('click', () => this.discardPDF());
        closePdfBtn?.addEventListener('click', () => this.hidePDFIndicator());
        
        // Modal controls
        const modalClose = document.getElementById('modalClose');
        const modalBackdrop = document.getElementById('modalBackdrop');
        
        modalClose?.addEventListener('click', () => this.closePDFModal());
        modalBackdrop?.addEventListener('click', () => this.closePDFModal());
        
        // New analysis button
        const newAnalysisBtn = document.getElementById('newAnalysisBtn');
        newAnalysisBtn?.addEventListener('click', () => this.startNewAnalysis());
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closePDFModal();
            }
        });
    }
    
    setupDragAndDrop() {
        const uploadArea = document.getElementById('uploadArea');
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, this.preventDefaults, false);
        });
        
        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                uploadArea.classList.add('drag-over');
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => {
                uploadArea.classList.remove('drag-over');
            }, false);
        });
        
        uploadArea.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFile(files[0]);
            }
        }, false);
    }
    
    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            this.handleFile(file);
        }
    }
    
    handleFile(file) {
        // Validate file
        if (!this.validateFile(file)) {
            return;
        }
        
        this.uploadedFile = file;
        this.showUploadLoading();
        
        // Simulate upload progress
        this.simulateUploadProgress().then(() => {
            this.displayImagePreview(file);
            this.hideUploadLoading();
            this.showAnalysisContainer();
        });
    }
    
    validateFile(file) {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        const maxSize = 10 * 1024 * 1024; // 10MB
        
        if (!allowedTypes.includes(file.type)) {
            this.showError('Please upload a valid image file (JPG, PNG, WebP)');
            return false;
        }
        
        if (file.size > maxSize) {
            this.showError('File size must be less than 10MB');
            return false;
        }
        
        return true;
    }
    
    showUploadLoading() {
        const uploadLoading = document.getElementById('uploadLoading');
        const progressFill = document.getElementById('uploadProgress');
        
        uploadLoading.style.display = 'block';
        progressFill.style.width = '0%';
    }
    
    hideUploadLoading() {
        const uploadLoading = document.getElementById('uploadLoading');
        uploadLoading.style.display = 'none';
    }
    
    simulateUploadProgress() {
        return new Promise((resolve) => {
            const progressFill = document.getElementById('uploadProgress');
            let progress = 0;
            
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    progressFill.style.width = progress + '%';
                    clearInterval(interval);
                    setTimeout(resolve, 300);
                } else {
                    progressFill.style.width = progress + '%';
                }
            }, 200);
        });
    }
    
    displayImagePreview(file) {
        const previewImage = document.getElementById('previewImage');
        const fileName = document.getElementById('fileName');
        const fileSize = document.getElementById('fileSize');
        const imageDimensions = document.getElementById('imageDimensions');
        
        // Create file reader
        const reader = new FileReader();
        reader.onload = (e) => {
            previewImage.src = e.target.result;
            
            // Get image dimensions
            const img = new Image();
            img.onload = () => {
                imageDimensions.textContent = `${img.width} × ${img.height}px`;
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
        
        // Update file info
        fileName.textContent = file.name;
        fileSize.textContent = this.formatFileSize(file.size);
    }
    
    showAnalysisContainer() {
        const analysisContainer = document.getElementById('analysisContainer');
        const uploadContainer = document.getElementById('uploadContainer');
        
        uploadContainer.style.display = 'none';
        analysisContainer.style.display = 'block';
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    startAnalysis() {
        if (this.isAnalyzing || !this.uploadedFile) return;
        
        this.isAnalyzing = true;
        this.showDiagnoseLoading();
        this.showAnalysisLoading();
        
        // Simulate analysis process
        this.simulateAnalysisProcess().then(() => {
            this.hideDiagnoseLoading();
            this.hideAnalysisLoading();
            this.generateMockPDF();
            this.showPDFResults();
            this.isAnalyzing = false;
        });
    }
    
    showDiagnoseLoading() {
        const diagnoseBtn = document.getElementById('diagnoseBtn');
        const btnText = diagnoseBtn.querySelector('.btn-text');
        const btnLoader = diagnoseBtn.querySelector('.btn-loader');
        
        diagnoseBtn.classList.add('loading');
        diagnoseBtn.disabled = true;
        btnText.style.opacity = '0';
        btnLoader.style.display = 'flex';
    }
    
    hideDiagnoseLoading() {
        const diagnoseBtn = document.getElementById('diagnoseBtn');
        const btnText = diagnoseBtn.querySelector('.btn-text');
        const btnLoader = diagnoseBtn.querySelector('.btn-loader');
        
        diagnoseBtn.classList.remove('loading');
        diagnoseBtn.disabled = false;
        btnText.style.opacity = '1';
        btnLoader.style.display = 'none';
    }
    
    showAnalysisLoading() {
        const analysisLoading = document.getElementById('analysisLoading');
        analysisLoading.style.display = 'block';
    }
    
    hideAnalysisLoading() {
        const analysisLoading = document.getElementById('analysisLoading');
        analysisLoading.style.display = 'none';
    }
    
    simulateAnalysisProcess() {
        return new Promise((resolve) => {
            const steps = ['step1', 'step2', 'step3', 'step4'];
            let currentStep = 0;
            
            const interval = setInterval(() => {
                if (currentStep > 0) {
                    document.getElementById(steps[currentStep - 1]).classList.remove('active');
                }
                
                if (currentStep < steps.length) {
                    document.getElementById(steps[currentStep]).classList.add('active');
                    currentStep++;
                } else {
                    clearInterval(interval);
                    setTimeout(resolve, 1000);
                }
            }, 1500);
        });
    }
    
    generateMockPDF() {
        // Generate mock PDF data (in real implementation, this would come from backend)
        this.pdfData = {
            url: this.createMockPDFURL(),
            filename: `leaf_analysis_${Date.now()}.pdf`,
            size: '2.3 MB',
            generatedAt: new Date()
        };
        
        // Update PDF info in UI
        const reportDate = document.getElementById('reportDate');
        const pdfSize = document.getElementById('pdfSize');
        
        reportDate.textContent = this.formatDate(this.pdfData.generatedAt);
        pdfSize.textContent = this.pdfData.size;
    }
    
    createMockPDFURL() {
        // In real implementation, this would be the actual PDF URL from backend
        // For demo purposes, we'll create a mock PDF content
        return this.generateMockPDFDataURL();
    }
    
    generateMockPDFDataURL() {
        // Create a mock PDF content as data URL for demonstration
        const pdfContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Leaf Health Analysis Report</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 40px; background: white; color: #333; }
                    .header { text-align: center; margin-bottom: 40px; }
                    .title { color: #2e7d32; font-size: 24px; font-weight: bold; }
                    .subtitle { color: #666; margin-top: 10px; }
                    .section { margin: 30px 0; }
                    .section h3 { color: #4caf50; border-bottom: 2px solid #4caf50; padding-bottom: 10px; }
                    .metric { display: inline-block; margin: 10px 20px; text-align: center; }
                    .metric-value { font-size: 32px; font-weight: bold; color: #2e7d32; }
                    .metric-label { color: #666; margin-top: 5px; }
                    .status { padding: 20px; background: #e8f5e9; border-radius: 8px; margin: 20px 0; }
                    .recommendations { background: #f1f8e9; padding: 20px; border-radius: 8px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1 class="title">AI-Driven Leaf Health Analysis Report</h1>
                    <p class="subtitle">Generated on ${this.formatDate(new Date())}</p>
                </div>
                
                <div class="section">
                    <h3>Analysis Results</h3>
                    <div class="status">
                        <strong>Overall Health Status:</strong> Moderate Health Issues Detected<br>
                        <strong>Disease Confidence:</strong> 87.3%<br>
                        <strong>Processing Time:</strong> 3.2 seconds
                    </div>
                </div>
                
                <div class="section">
                    <h3>Key Metrics</h3>
                    <div class="metric">
                        <div class="metric-value">23.5%</div>
                        <div class="metric-label">Damage Area</div>
                    </div>
                    <div class="metric">
                        <div class="metric-value">4.2</div>
                        <div class="metric-label">Leaf Area Index</div>
                    </div>
                    <div class="metric">
                        <div class="metric-value">76.5%</div>
                        <div class="metric-label">Healthy Area</div>
                    </div>
                </div>
                
                <div class="section">
                    <h3>Detected Issues</h3>
                    <ul>
                        <li><strong>Leaf Spot Disease:</strong> 15.2% coverage (High confidence: 89%)</li>
                        <li><strong>Nutrient Deficiency:</strong> Signs of nitrogen deficiency detected</li>
                        <li><strong>Minor Pest Damage:</strong> 3.1% area affected</li>
                    </ul>
                </div>
                
                <div class="recommendations">
                    <h3>Recommendations</h3>
                    <ol>
                        <li>Apply fungicide treatment for leaf spot disease control</li>
                        <li>Implement nitrogen-rich fertilizer application</li>
                        <li>Monitor for pest activity and consider integrated pest management</li>
                        <li>Improve drainage to reduce moisture-related diseases</li>
                        <li>Schedule follow-up analysis in 2-3 weeks</li>
                    </ol>
                </div>
                
                <div class="section">
                    <p><em>This report was generated using AI-powered image analysis. For critical agricultural decisions, please consult with agricultural experts.</em></p>
                </div>
            </body>
            </html>
        `;
        
        return 'data:text/html;charset=utf-8,' + encodeURIComponent(pdfContent);
    }
    
    showPDFResults() {
        const pdfResults = document.getElementById('pdfResults');
        const newAnalysisSection = document.getElementById('newAnalysisSection');
        
        pdfResults.style.display = 'block';
        newAnalysisSection.style.display = 'block';
    }
    
    formatDate(date) {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
    
    openPDFModal() {
        const modal = document.getElementById('pdfModal');
        const viewer = document.getElementById('pdfViewer');
        
        if (this.pdfData && this.pdfData.url) {
            viewer.src = this.pdfData.url;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Show stored PDF indicator when modal is opened
            this.showPDFIndicator();
        }
    }
    
    closePDFModal() {
        const modal = document.getElementById('pdfModal');
        const viewer = document.getElementById('pdfViewer');
        
        modal.style.display = 'none';
        viewer.src = '';
        document.body.style.overflow = '';
        
        // Keep the PDF indicator visible after closing modal
        this.showPDFIndicator();
    }
    
    showPDFIndicator() {
        const storedPdf = document.getElementById('storedPdf');
        storedPdf.style.display = 'block';
    }
    
    hidePDFIndicator() {
        const storedPdf = document.getElementById('storedPdf');
        storedPdf.style.display = 'none';
    }
    
    downloadPDF() {
        if (!this.pdfData) return;
        
        // In real implementation, this would download the actual PDF
        // For demo, we'll create a downloadable HTML file
        const link = document.createElement('a');
        link.href = this.pdfData.url;
        link.download = this.pdfData.filename.replace('.pdf', '.html');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        this.showNotification('Report downloaded successfully!', 'success');
    }
    
    discardPDF() {
        if (confirm('Are you sure you want to discard the analysis report?')) {
            this.pdfData = null;
            this.hidePDFIndicator();
            
            const pdfResults = document.getElementById('pdfResults');
            pdfResults.style.display = 'none';
            
            this.showNotification('Report discarded', 'info');
        }
    }
    
    resetUpload() {
        this.uploadedFile = null;
        
        const analysisContainer = document.getElementById('analysisContainer');
        const uploadContainer = document.getElementById('uploadContainer');
        const fileInput = document.getElementById('fileInput');
        
        analysisContainer.style.display = 'none';
        uploadContainer.style.display = 'block';
        fileInput.value = '';
        
        // Reset all loading states
        this.hideUploadLoading();
        this.hideAnalysisLoading();
        this.hideDiagnoseLoading();
    }
    
    startNewAnalysis() {
        // Keep the PDF but reset the analysis interface
        this.resetUpload();
        this.showPDFIndicator(); // Keep PDF indicator if there's a stored PDF
    }
    
    showError(message) {
        this.showNotification(message, 'error');
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">✕</button>
            </div>
        `;
        
        // Add styles if not already added
        if (!document.querySelector('#notification-styles')) {
            this.addNotificationStyles();
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
        
        // Manual close
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => notification.remove());
    }
    
    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || icons.info;
    }
    
    addNotificationStyles() {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 3000;
                max-width: 400px;
                animation: slideInRight 0.3s ease-out;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                backdrop-filter: blur(10px);
            }
            
            .notification-success .notification-content {
                background: rgba(76, 175, 80, 0.9);
                border: 1px solid #4caf50;
                color: white;
            }
            
            .notification-error .notification-content {
                background: rgba(244, 67, 54, 0.9);
                border: 1px solid #f44336;
                color: white;
            }
            
            .notification-warning .notification-content {
                background: rgba(255, 152, 0, 0.9);
                border: 1px solid #ff9800;
                color: white;
            }
            
            .notification-info .notification-content {
                background: rgba(33, 150, 243, 0.9);
                border: 1px solid #2196f3;
                color: white;
            }
            
            .notification-message {
                flex: 1;
                font-weight: 500;
            }
            
            .notification-close {
                background: none;
                border: none;
                color: currentColor;
                cursor: pointer;
                font-size: 16px;
                opacity: 0.7;
                transition: opacity 0.2s ease;
            }
            
            .notification-close:hover {
                opacity: 1;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Initialize AI Analysis when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Prevent multiple initializations
    if (window.aiInitialized) {
        return;
    }
    
    // Only initialize if we're on the AI analysis page
    if (document.getElementById('uploadContainer')) {
        try {
            window.aiAnalysisController = new AIAnalysisController();
            window.aiInitialized = true;
        } catch (error) {
            console.warn('Error initializing AI Analysis:', error);
        }
    }
});

// Mark as unloading to prevent loops
window.addEventListener('beforeunload', () => {
    window.isUnloading = true;
    window.aiInitialized = false;
});

// Prevent errors from causing page refresh
window.addEventListener('error', (e) => {
    console.warn('AI Script error caught:', e.error);
    e.preventDefault();
});