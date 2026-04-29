class ContentScriptManager {
    constructor() {
        this.isInitialized = false;
        this.detectionOverlay = null;
        this.scanResults = new Map();
        this.init();
    }

    init() {
        if (this.isInitialized) return;

        this.setupEventListeners();
        this.createDetectionOverlay();
        this.observeImageChanges();
        this.isInitialized = true;

        console.log('Stegano-Secure content script initialized');
    }

    setupEventListeners() {
        chrome.runtime.onMessage.addListener(this.onMessage.bind(this));

        document.addEventListener('contextmenu', this.onContextMenu.bind(this));
        document.addEventListener('keydown', this.onKeyDown.bind(this));
    }

    onMessage(request, sender, sendResponse) {
        switch (request.action) {
            case 'scanImages':
                this.scanAllImages();
                break;
            case 'highlightSuspicious':
                this.highlightSuspiciousImages(request.results);
                break;
            case 'toggleOverlay':
                this.toggleDetectionOverlay();
                break;
            default:
                break;
        }
    }

    onContextMenu(event) {
        if (event.target.tagName === 'IMG') {
            this.lastRightClickedImage = event.target;
        }
    }

    onKeyDown(event) {
        if (event.ctrlKey && event.shiftKey && event.key === 'S') {
            event.preventDefault();
            this.scanAllImages();
        }
    }

    scanAllImages() {
        const images = document.querySelectorAll('img');
        const imageData = Array.from(images).map(img => ({
            src: img.src,
            alt: img.alt || '',
            width: img.naturalWidth || img.width,
            height: img.naturalHeight || img.height,
            element: img
        })).filter(img => img.src && !img.src.startsWith('data:'));

        if (imageData.length === 0) {
            this.showInPageNotification('No images found on this page', 'info');
            return;
        }

        this.showInPageNotification(`🔍 Scanning ${imageData.length} images...`, 'info');

        chrome.runtime.sendMessage({
            action: 'imagesFound',
            count: imageData.length,
            images: imageData.map(img => ({
                src: img.src,
                alt: img.alt,
                width: img.width,
                height: img.height
            }))
        });

        this.addScanningIndicators(imageData);
    }

    addScanningIndicators(images) {
        images.forEach((imgData, index) => {
            setTimeout(() => {
                this.addImageIndicator(imgData.element, 'scanning');
            }, index * 100);
        });
    }

    addImageIndicator(img, status) {
        this.removeImageIndicator(img);

        const indicator = document.createElement('div');
        indicator.className = `stegano-indicator stegano-${status}`;
        indicator.innerHTML = this.getIndicatorContent(status);

        img.style.position = 'relative';

        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        wrapper.style.display = 'inline-block';

        img.parentNode.insertBefore(wrapper, img);
        wrapper.appendChild(img);
        wrapper.appendChild(indicator);
    }

    removeImageIndicator(img) {
        const existing = img.parentNode.querySelector('.stegano-indicator');
        if (existing) {
            existing.remove();
        }
    }

    getIndicatorContent(status) {
        const icons = {
            scanning: '🔍',
            suspicious: '🚨',
            clean: '✅',
            error: '❌'
        };

        const colors = {
            scanning: '#ffa500',
            suspicious: '#ff4444',
            clean: '#00ff88',
            error: '#666'
        };

        return `
            <div style="
                position: absolute;
                top: 5px;
                right: 5px;
                background: ${colors[status]}cc;
                color: white;
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: bold;
                display: flex;
                align-items: center;
                gap: 4px;
                z-index: 10000;
                backdrop-filter: blur(4px);
                animation: steganoPulse 2s infinite;
            ">
                <span>${icons[status]}</span>
                <span>${status.toUpperCase()}</span>
            </div>
        `;
    }

    highlightSuspiciousImages(results) {
        results.forEach(result => {
            const img = document.querySelector(`img[src="${result.imageUrl}"]`);
            if (img) {
                const status = result.suspicious ? 'suspicious' : 'clean';
                this.addImageIndicator(img, status);
                this.scanResults.set(result.imageUrl, result);
            }
        });
    }

    createDetectionOverlay() {
        if (this.detectionOverlay) return;

        this.detectionOverlay = document.createElement('div');
        this.detectionOverlay.id = 'stegano-detection-overlay';
        this.detectionOverlay.innerHTML = `
            <div class="stegano-overlay-content">
                <div class="stegano-overlay-header">
                    <h3>🛡️ Stegano-Secure Detection Results</h3>
                    <button class="stegano-close-btn">×</button>
                </div>
                <div class="stegano-overlay-body">
                    <div id="stegano-results-container"></div>
                </div>
            </div>
        `;

        document.body.appendChild(this.detectionOverlay);

        this.detectionOverlay.querySelector('.stegano-close-btn').addEventListener('click', () => {
            this.hideDetectionOverlay();
        });
    }

    showDetectionOverlay(results) {
        const container = document.getElementById('stegano-results-container');
        container.innerHTML = '';

        if (results.length === 0) {
            container.innerHTML = '<p class="stegano-no-results">No suspicious images detected</p>';
        } else {
            results.forEach(result => {
                const resultEl = this.createResultElement(result);
                container.appendChild(resultEl);
            });
        }

        this.detectionOverlay.style.display = 'flex';
    }

    hideDetectionOverlay() {
        if (this.detectionOverlay) {
            this.detectionOverlay.style.display = 'none';
        }
    }

    toggleDetectionOverlay() {
        if (!this.detectionOverlay) return;

        const isVisible = this.detectionOverlay.style.display === 'flex';
        if (isVisible) {
            this.hideDetectionOverlay();
        } else {
            const results = Array.from(this.scanResults.values());
            this.showDetectionOverlay(results);
        }
    }

    createResultElement(result) {
        const div = document.createElement('div');
        div.className = `stegano-result ${result.suspicious ? 'suspicious' : 'clean'}`;

        const confidence = (result.confidence * 100).toFixed(1);

        div.innerHTML = `
            <div class="stegano-result-image">
                <img src="${result.imageUrl}" alt="Analyzed image">
            </div>
            <div class="stegano-result-info">
                <div class="stegano-result-status ${result.suspicious ? 'suspicious' : 'clean'}">
                    ${result.suspicious ? '🚨 SUSPICIOUS' : '✅ CLEAN'}
                </div>
                <div class="stegano-result-confidence">
                    Confidence: ${confidence}%
                </div>
                ${result.message ? `<div class="stegano-result-message">Hidden message detected</div>` : ''}
            </div>
            <div class="stegano-result-actions">
                <button onclick="window.scrollTo({top: document.querySelector('img[src=&quot;${result.imageUrl}&quot;]').offsetTop - 100, behavior: 'smooth'})">
                    📍 Locate
                </button>
            </div>
        `;

        return div;
    }

    showInPageNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `stegano-notification stegano-${type}`;
        notification.textContent = message;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('stegano-show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('stegano-show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    observeImageChanges() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const images = node.tagName === 'IMG' ? [node] : node.querySelectorAll('img');
                        if (images.length > 0) {
                            console.log(`New images detected: ${images.length}`);
                        }
                    }
                });
            });
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    cleanup() {
        if (this.detectionOverlay && this.detectionOverlay.parentNode) {
            this.detectionOverlay.parentNode.removeChild(this.detectionOverlay);
        }

        document.querySelectorAll('.stegano-indicator').forEach(indicator => {
            indicator.remove();
        });

        document.querySelectorAll('.stegano-notification').forEach(notification => {
            notification.remove();
        });
    }
}

// Initialize content script when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ContentScriptManager();
    });
} else {
    new ContentScriptManager();
}

// Prevent multiple initializations
window.steganographyContentScript = true;
