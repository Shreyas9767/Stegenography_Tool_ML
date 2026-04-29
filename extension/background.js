class BackgroundService {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        // Don't create context menus immediately to avoid conflicts
        // They will be created in onInstalled or onStartup
    }

    setupEventListeners() {
        chrome.runtime.onInstalled.addListener(this.onInstalled.bind(this));
        chrome.runtime.onStartup.addListener(this.onStartup.bind(this));
        chrome.runtime.onMessage.addListener(this.onMessage.bind(this));
        chrome.contextMenus.onClicked.addListener(this.onContextMenuClick.bind(this));
        chrome.action.onClicked.addListener(this.onActionClick.bind(this));
    }

    onInstalled(details) {
        console.log('Extension installed/updated:', details);

        // Give context menus time to clear before creating new ones
        setTimeout(() => {
            this.createContextMenus();
        }, 100);

        if (details.reason === 'install') {
            this.showWelcomeNotification();
            // Don't auto-open welcome page to avoid being intrusive
            console.log('Welcome to Stegano-Secure!');
        } else if (details.reason === 'update') {
            this.showUpdateNotification(details.previousVersion);
        }
    }

    onStartup() {
        console.log('Stegano-Secure extension started');
        this.createContextMenus();
        this.checkBackendConnection();
    }

    onMessage(request, sender, sendResponse) {
        switch (request.action) {
            case 'imagesFound':
                this.handleImagesFound(request.images);
                break;
            case 'detectImage':
                this.detectImageSteganography(request.imageUrl);
                break;
            case 'enableContextMenu':
                this.createContextMenus();
                sendResponse({ success: true });
                break;
            case 'getSettings':
                this.getSettings(sendResponse);
                return true;
            case 'saveSettings':
                this.saveSettings(request.settings, sendResponse);
                return true;
            case 'settingsUpdated':
                console.log('Settings updated:', request.settings);
                break;
            default:
                console.warn('Unknown message action:', request.action);
        }
    }

    onContextMenuClick(info, tab) {
        if (info.menuItemId === 'detectSteganography') {
            this.analyzeImage(info.srcUrl, tab);
        }
    }

    onActionClick(tab) {
        chrome.action.openPopup();
    }

    createContextMenus() {
        chrome.contextMenus.removeAll(() => {
            try {
                chrome.contextMenus.create({
                    id: 'detectSteganography',
                    title: '🔍 Detect Steganography',
                    contexts: ['image'],
                    documentUrlPatterns: ['http://*/*', 'https://*/*']
                }, () => {
                    if (chrome.runtime.lastError) {
                        console.warn('Context menu creation error:', chrome.runtime.lastError);
                    }
                });

                chrome.contextMenus.create({
                    id: 'scanAllImages',
                    title: '🌐 Scan All Page Images',
                    contexts: ['page'],
                    documentUrlPatterns: ['http://*/*', 'https://*/*']
                }, () => {
                    if (chrome.runtime.lastError) {
                        console.warn('Context menu creation error:', chrome.runtime.lastError);
                    }
                });

                chrome.contextMenus.create({
                    id: 'openSteganoSecure',
                    title: '🚀 Open Stegano-Secure App',
                    contexts: ['page', 'image']
                }, () => {
                    if (chrome.runtime.lastError) {
                        console.warn('Context menu creation error:', chrome.runtime.lastError);
                    }
                });
            } catch (error) {
                console.error('Failed to create context menus:', error);
            }
        });
    }

    async analyzeImage(imageUrl, tab) {
        try {
            this.showNotification('🔍 Analyzing image for hidden content...', 'info');

            const response = await fetch(imageUrl);
            const blob = await response.blob();

            const formData = new FormData();
            formData.append('image', blob);
            formData.append('password', 'default-key');

            const apiResponse = await fetch('http://localhost:5000/api/decode', {
                method: 'POST',
                body: formData
            });

            if (apiResponse.ok) {
                const result = await apiResponse.json();
                this.handleDetectionResult(result, imageUrl);
            } else {
                throw new Error('Analysis failed');
            }
        } catch (error) {
            this.showNotification('❌ Failed to analyze image', 'error');
            console.error('Image analysis error:', error);
        }
    }

    handleDetectionResult(result, imageUrl) {
        const confidence = (result.detection.confidence * 100).toFixed(1);
        const suspicious = result.detection.suspicious;

        if (suspicious) {
            this.showNotification(
                `🚨 Steganography detected! Confidence: ${confidence}%`,
                'warning',
                () => this.showDetailedResult(result, imageUrl)
            );
        } else {
            this.showNotification(
                `✅ Image appears clean. Confidence: ${confidence}%`,
                'success'
            );
        }
    }

    showDetailedResult(result, imageUrl) {
        chrome.tabs.create({
            url: chrome.runtime.getURL(`result.html?data=${encodeURIComponent(JSON.stringify({
                result,
                imageUrl
            }))}`)
        });
    }

    handleImagesFound(images) {
        console.log(`Processing ${images.length} images for steganography detection`);

        images.forEach(async (img, index) => {
            setTimeout(() => {
                this.analyzeImage(img.src);
            }, index * 1000);
        });
    }

    async checkBackendConnection() {
        try {
            const response = await fetch('http://localhost:5000/api/status');
            if (response.ok) {
                this.setBadgeText('ON', '#00ff88');
            } else {
                this.setBadgeText('OFF', '#ff4444');
            }
        } catch (error) {
            this.setBadgeText('OFF', '#ff4444');
        }
    }

    setBadgeText(text, color) {
        chrome.action.setBadgeText({ text });
        chrome.action.setBadgeBackgroundColor({ color });
    }

    showNotification(message, type = 'info', onClick = null) {
        // Check if notifications API is available
        if (!chrome.notifications) {
            console.log('Notifications not available:', message);
            return;
        }

        const options = {
            type: 'basic',
            iconUrl: 'icons/icon48.png',
            title: 'Stegano-Secure',
            message: message
        };

        chrome.notifications.create(options, (notificationId) => {
            if (chrome.runtime.lastError) {
                console.warn('Notification error:', chrome.runtime.lastError);
                return;
            }

            if (onClick) {
                chrome.notifications.onClicked.addListener((clickedId) => {
                    if (clickedId === notificationId) {
                        onClick();
                    }
                });
            }
        });
    }

    showWelcomeNotification() {
        this.showNotification(
            '🎉 Welcome to Stegano-Secure! Click the extension icon to get started.',
            'success'
        );
    }

    showUpdateNotification(previousVersion) {
        this.showNotification(
            `✨ Updated to latest version! Previously: ${previousVersion}`,
            'success'
        );
    }

    openWelcomePage() {
        chrome.tabs.create({
            url: chrome.runtime.getURL('welcome.html')
        });
    }

    getSettings(sendResponse) {
        chrome.storage.local.get([
            'apiUrl',
            'webAppUrl',
            'autoDetect',
            'notifications'
        ], (result) => {
            sendResponse({
                apiUrl: result.apiUrl || 'http://localhost:5000/api',
                webAppUrl: result.webAppUrl || 'http://localhost:3000',
                autoDetect: result.autoDetect !== false,
                notifications: result.notifications !== false
            });
        });
    }

    saveSettings(settings, sendResponse) {
        chrome.storage.local.set(settings, () => {
            sendResponse({ success: true });
            this.showNotification('⚙️ Settings saved successfully!', 'success');
        });
    }

    // Cleanup on extension shutdown
    cleanup() {
        try {
            chrome.contextMenus.removeAll();
        } catch (error) {
            console.warn('Failed to remove context menus:', error);
        }

        try {
            if (chrome.notifications) {
                chrome.notifications.getAll((notifications) => {
                    Object.keys(notifications).forEach(id => {
                        chrome.notifications.clear(id);
                    });
                });
            }
        } catch (error) {
            console.warn('Failed to clear notifications:', error);
        }
    }
}

// Initialize background service
const backgroundService = new BackgroundService();

// Cleanup on extension unload
chrome.runtime.onSuspend.addListener(() => {
    backgroundService.cleanup();
});
