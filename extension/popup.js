class SteganographyExtension {
    constructor() {
        this.apiUrl = 'http://localhost:5000/api';
        this.webAppUrl = 'http://localhost:3000';
        this.currentTab = 'encode';
        this.selectedFile = null;
        this.isProcessing = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.checkBackendStatus();
        this.loadStoredData();
    }

    setupEventListeners() {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        document.getElementById('imageInput').addEventListener('change', (e) => this.handleFileSelect(e, 'encode'));
        document.getElementById('decodeImageInput').addEventListener('change', (e) => this.handleFileSelect(e, 'decode'));

        document.getElementById('uploadArea').addEventListener('click', () => document.getElementById('imageInput').click());
        document.getElementById('decodeUploadArea').addEventListener('click', () => document.getElementById('decodeImageInput').click());

        this.setupDragAndDrop('uploadArea', 'imageInput');
        this.setupDragAndDrop('decodeUploadArea', 'decodeImageInput');

        document.getElementById('message').addEventListener('input', this.updateCharCount.bind(this));

        document.getElementById('encodeBtn').addEventListener('click', this.handleEncode.bind(this));
        document.getElementById('decodeBtn').addEventListener('click', this.handleDecode.bind(this));
        document.getElementById('copyBtn').addEventListener('click', this.copyToClipboard.bind(this));

        document.getElementById('detectPageBtn').addEventListener('click', this.detectPageImages.bind(this));
        document.getElementById('detectRightClickBtn').addEventListener('click', this.enableRightClickDetection.bind(this));

        document.getElementById('settingsBtn').addEventListener('click', this.openSettings.bind(this));
        document.getElementById('helpBtn').addEventListener('click', this.openHelp.bind(this));
        document.getElementById('openAppBtn').addEventListener('click', this.openWebApp.bind(this));

        document.getElementById('notificationClose').addEventListener('click', this.hideNotification.bind(this));
    }

    setupDragAndDrop(areaId, inputId) {
        const area = document.getElementById(areaId);
        const input = document.getElementById(inputId);

        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            area.addEventListener(eventName, this.preventDefaults, false);
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            area.addEventListener(eventName, () => area.classList.add('dragover'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            area.addEventListener(eventName, () => area.classList.remove('dragover'), false);
        });

        area.addEventListener('drop', (e) => this.handleDrop(e, input), false);
    }

    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    handleDrop(e, input) {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            input.files = files;
            const event = new Event('change', { bubbles: true });
            input.dispatchEvent(event);
        }
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(tabName).classList.add('active');
    }

    handleFileSelect(event, type) {
        const file = event.target.files[0];
        if (!file) return;

        const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/bmp', 'image/webp', 'image/gif'];
        if (!allowedTypes.includes(file.type)) {
            this.showNotification('Please select a valid image file (PNG, JPG, BMP, WEBP, GIF)', 'error');
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            this.showNotification('File size must be less than 10MB', 'error');
            return;
        }

        this.selectedFile = file;
        this.updateUploadArea(type, file);
        this.updateButtonStates();
    }

    updateUploadArea(type, file) {
        const areaId = type === 'encode' ? 'uploadArea' : 'decodeUploadArea';
        const area = document.getElementById(areaId);

        area.innerHTML = `
            <div class="upload-icon">✅</div>
            <p><strong>${file.name}</strong></p>
            <small>${(file.size / (1024 * 1024)).toFixed(2)} MB • ${file.type.split('/')[1].toUpperCase()}</small>
        `;
    }

    updateCharCount() {
        const message = document.getElementById('message').value;
        const count = document.getElementById('messageCount');
        count.textContent = message.length;
        count.style.color = message.length > 4000 ? '#ff6b6b' : '#888';
    }

    updateButtonStates() {
        const encodeBtn = document.getElementById('encodeBtn');
        const decodeBtn = document.getElementById('decodeBtn');
        const message = document.getElementById('message').value;

        encodeBtn.disabled = !this.selectedFile || !message.trim() || this.isProcessing;
        decodeBtn.disabled = !this.selectedFile || this.isProcessing;
    }

    async checkBackendStatus() {
        try {
            const response = await fetch(`${this.apiUrl}/status`);
            if (response.ok) {
                this.updateStatus(true);
            } else {
                this.updateStatus(false);
            }
        } catch (error) {
            this.updateStatus(false);
        }
    }

    updateStatus(isOnline) {
        const statusDot = document.querySelector('.status-dot');
        const statusText = document.querySelector('.status-text');

        if (isOnline) {
            statusDot.className = 'status-dot online';
            statusText.textContent = 'Online';
        } else {
            statusDot.className = 'status-dot offline';
            statusText.textContent = 'Offline';
        }
    }

    async handleEncode() {
        if (!this.selectedFile) return;

        const message = document.getElementById('message').value;
        const password = document.getElementById('password').value;

        if (!message.trim()) {
            this.showNotification('Please enter a message to encode', 'error');
            return;
        }

        this.isProcessing = true;
        this.updateButtonStates();
        this.showProgress('Encoding message...', 0);

        try {
            const formData = new FormData();
            formData.append('image', this.selectedFile);
            formData.append('message', message);
            formData.append('password', password || 'default-key');

            this.updateProgress(30);

            const response = await fetch(`${this.apiUrl}/encode`, {
                method: 'POST',
                body: formData
            });

            this.updateProgress(80);

            if (response.ok) {
                const blob = await response.blob();
                this.updateProgress(100);

                setTimeout(() => {
                    this.downloadFile(blob, 'stego-image.png');
                    this.showNotification('✅ Message encoded successfully!', 'success');
                    this.hideProgress();
                    this.clearForm();
                }, 500);
            } else {
                const error = await response.json();
                throw new Error(error.error || 'Encoding failed');
            }
        } catch (error) {
            this.showNotification(`❌ Encoding failed: ${error.message}`, 'error');
            this.hideProgress();
        }

        this.isProcessing = false;
        this.updateButtonStates();
    }

    async handleDecode() {
        if (!this.selectedFile) return;

        const password = document.getElementById('decodePassword').value;

        this.isProcessing = true;
        this.updateButtonStates();
        this.showProgress('Decoding message...', 0);

        try {
            const formData = new FormData();
            formData.append('image', this.selectedFile);
            formData.append('password', password || 'default-key');

            this.updateProgress(40);

            const response = await fetch(`${this.apiUrl}/decode`, {
                method: 'POST',
                body: formData
            });

            this.updateProgress(80);

            if (response.ok) {
                const result = await response.json();
                this.updateProgress(100);

                setTimeout(() => {
                    this.showDecodeResult(result);
                    this.hideProgress();
                }, 500);
            } else {
                const error = await response.json();
                throw new Error(error.error || 'Decoding failed');
            }
        } catch (error) {
            this.showNotification(`❌ Decoding failed: ${error.message}`, 'error');
            this.hideProgress();
        }

        this.isProcessing = false;
        this.updateButtonStates();
    }

    showDecodeResult(result) {
        const resultSection = document.getElementById('decodeResult');
        const messageTextarea = document.getElementById('decodedMessage');

        messageTextarea.value = result.message;
        resultSection.style.display = 'block';

        const confidence = (result.detection.confidence * 100).toFixed(1);
        const status = result.detection.suspicious ? 'Suspicious' : 'Clean';

        this.showNotification(
            `🔍 Detection: ${status} (${confidence}% confidence)`,
            result.detection.suspicious ? 'warning' : 'success'
        );
    }

    async copyToClipboard() {
        const message = document.getElementById('decodedMessage').value;
        try {
            await navigator.clipboard.writeText(message);
            this.showNotification('📋 Message copied to clipboard!', 'success');
        } catch (error) {
            this.showNotification('❌ Failed to copy message', 'error');
        }
    }

    async detectPageImages() {
        try {
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            if (!tab || !tab.id) {
                throw new Error('No active tab found');
            }

            // Send message to content script instead of injecting code
            chrome.tabs.sendMessage(tab.id, {
                action: 'scanImages'
            }, (response) => {
                if (chrome.runtime.lastError) {
                    this.showNotification('❌ Failed to scan page images', 'error');
                } else {
                    this.showNotification('🔍 Scanning page images...', 'info');
                }
            });
        } catch (error) {
            this.showNotification('❌ Failed to scan page images', 'error');
            console.error('Page scan error:', error);
        }
    }

    scanPageImages() {
        const images = document.querySelectorAll('img');
        console.log(`Found ${images.length} images on the page`);

        chrome.runtime.sendMessage({
            action: 'imagesFound',
            count: images.length,
            images: Array.from(images).map(img => ({
                src: img.src,
                alt: img.alt,
                width: img.width,
                height: img.height
            }))
        });
    }

    async enableRightClickDetection() {
        try {
            // Send message to background script to handle context menu creation
            chrome.runtime.sendMessage({
                action: 'enableContextMenu'
            }, (response) => {
                if (chrome.runtime.lastError) {
                    this.showNotification('❌ Failed to enable right-click detection', 'error');
                } else {
                    this.showNotification('✅ Right-click detection enabled!', 'success');
                }
            });
        } catch (error) {
            this.showNotification('❌ Failed to enable right-click detection', 'error');
            console.error('Context menu error:', error);
        }
    }

    downloadFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    clearForm() {
        document.getElementById('message').value = '';
        document.getElementById('password').value = '';
        document.getElementById('imageInput').value = '';
        document.getElementById('uploadArea').innerHTML = `
            <div class="upload-icon">📁</div>
            <p>Click to select or drag image here</p>
            <small>Supports: PNG, JPG, BMP, WEBP, GIF</small>
        `;
        this.selectedFile = null;
        this.updateCharCount();
        this.updateButtonStates();
    }

    showProgress(text, progress) {
        const section = document.getElementById('progressSection');
        const fill = document.getElementById('progressFill');
        const textEl = document.getElementById('progressText');

        section.style.display = 'block';
        fill.style.width = `${progress}%`;
        textEl.textContent = text;
    }

    updateProgress(progress) {
        const fill = document.getElementById('progressFill');
        fill.style.width = `${progress}%`;
    }

    hideProgress() {
        const section = document.getElementById('progressSection');
        section.style.display = 'none';
    }

    showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        const text = document.getElementById('notificationText');

        notification.className = `notification ${type}`;
        text.textContent = message;
        notification.style.display = 'flex';

        setTimeout(() => this.hideNotification(), 4000);
    }

    hideNotification() {
        const notification = document.getElementById('notification');
        notification.style.display = 'none';
    }

    openSettings() {
        try {
            chrome.tabs.create({ url: chrome.runtime.getURL('settings.html') });
        } catch (error) {
            console.error('Failed to open settings:', error);
        }
    }

    openHelp() {
        try {
            chrome.tabs.create({ url: 'https://github.com/stegano-secure/help' });
        } catch (error) {
            console.error('Failed to open help:', error);
        }
    }

    openWebApp() {
        try {
            chrome.tabs.create({ url: this.webAppUrl });
        } catch (error) {
            console.error('Failed to open web app:', error);
        }
    }

    loadStoredData() {
        try {
            chrome.storage.local.get(['apiUrl', 'webAppUrl'], (result) => {
                if (chrome.runtime.lastError) {
                    console.warn('Failed to load stored data:', chrome.runtime.lastError);
                    return;
                }
                if (result.apiUrl) this.apiUrl = result.apiUrl;
                if (result.webAppUrl) this.webAppUrl = result.webAppUrl;
            });
        } catch (error) {
            console.error('Storage access error:', error);
        }
    }

    saveSettings(settings) {
        try {
            chrome.storage.local.set(settings, () => {
                if (chrome.runtime.lastError) {
                    console.warn('Failed to save settings:', chrome.runtime.lastError);
                }
            });
        } catch (error) {
            console.error('Storage save error:', error);
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SteganographyExtension();
});
