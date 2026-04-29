class SettingsManager {
    constructor() {
        this.defaultSettings = {
            apiUrl: 'http://localhost:5000/api',
            webAppUrl: 'http://localhost:3000',
            autoDetect: true,
            showIndicators: true,
            rightClickDetection: true,
            notifications: true,
            soundAlerts: false,
            maxConcurrentScans: 3,
            scanTimeout: 30
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadSettings();
        this.checkBackendStatus();

        setInterval(() => this.checkBackendStatus(), 30000);
    }

    setupEventListeners() {
        document.getElementById('saveBtn').addEventListener('click', this.saveSettings.bind(this));
        document.getElementById('resetBtn').addEventListener('click', this.resetSettings.bind(this));
        document.getElementById('testConnectionBtn').addEventListener('click', this.testConnection.bind(this));

        document.getElementById('apiUrl').addEventListener('input', this.validateUrl.bind(this));
        document.getElementById('webAppUrl').addEventListener('input', this.validateUrl.bind(this));

        document.getElementById('rightClickDetection').addEventListener('change', this.toggleContextMenu.bind(this));
    }

    async loadSettings() {
        try {
            const settings = await this.getStoredSettings();
            this.populateForm(settings);
        } catch (error) {
            console.error('Failed to load settings:', error);
            this.showNotification('Failed to load settings', 'error');
        }
    }

    getStoredSettings() {
        return new Promise((resolve) => {
            chrome.storage.local.get(Object.keys(this.defaultSettings), (result) => {
                const settings = { ...this.defaultSettings, ...result };
                resolve(settings);
            });
        });
    }

    populateForm(settings) {
        document.getElementById('apiUrl').value = settings.apiUrl;
        document.getElementById('webAppUrl').value = settings.webAppUrl;
        document.getElementById('autoDetect').checked = settings.autoDetect;
        document.getElementById('showIndicators').checked = settings.showIndicators;
        document.getElementById('rightClickDetection').checked = settings.rightClickDetection;
        document.getElementById('notifications').checked = settings.notifications;
        document.getElementById('soundAlerts').checked = settings.soundAlerts;
        document.getElementById('maxConcurrentScans').value = settings.maxConcurrentScans;
        document.getElementById('scanTimeout').value = settings.scanTimeout;
    }

    async saveSettings() {
        try {
            const settings = this.collectFormData();

            if (!this.validateSettings(settings)) {
                return;
            }

            await this.storeSettings(settings);

            chrome.runtime.sendMessage({
                action: 'settingsUpdated',
                settings: settings
            });

            this.showNotification('Settings saved successfully!', 'success');

            if (settings.rightClickDetection) {
                this.enableContextMenu();
            } else {
                this.disableContextMenu();
            }

        } catch (error) {
            console.error('Failed to save settings:', error);
            this.showNotification('Failed to save settings', 'error');
        }
    }

    collectFormData() {
        return {
            apiUrl: document.getElementById('apiUrl').value.trim(),
            webAppUrl: document.getElementById('webAppUrl').value.trim(),
            autoDetect: document.getElementById('autoDetect').checked,
            showIndicators: document.getElementById('showIndicators').checked,
            rightClickDetection: document.getElementById('rightClickDetection').checked,
            notifications: document.getElementById('notifications').checked,
            soundAlerts: document.getElementById('soundAlerts').checked,
            maxConcurrentScans: parseInt(document.getElementById('maxConcurrentScans').value),
            scanTimeout: parseInt(document.getElementById('scanTimeout').value)
        };
    }

    validateSettings(settings) {
        if (!this.isValidUrl(settings.apiUrl)) {
            this.showNotification('Please enter a valid API URL', 'error');
            return false;
        }

        if (!this.isValidUrl(settings.webAppUrl)) {
            this.showNotification('Please enter a valid Web App URL', 'error');
            return false;
        }

        if (settings.maxConcurrentScans < 1 || settings.maxConcurrentScans > 10) {
            this.showNotification('Maximum concurrent scans must be between 1 and 10', 'error');
            return false;
        }

        if (settings.scanTimeout < 5 || settings.scanTimeout > 60) {
            this.showNotification('Scan timeout must be between 5 and 60 seconds', 'error');
            return false;
        }

        return true;
    }

    isValidUrl(string) {
        try {
            new URL(string);
            return true;
        } catch (_) {
            return false;
        }
    }

    storeSettings(settings) {
        return new Promise((resolve, reject) => {
            chrome.storage.local.set(settings, () => {
                if (chrome.runtime.lastError) {
                    reject(chrome.runtime.lastError);
                } else {
                    resolve();
                }
            });
        });
    }

    async resetSettings() {
        try {
            await this.storeSettings(this.defaultSettings);
            this.populateForm(this.defaultSettings);
            this.showNotification('Settings reset to defaults', 'success');
        } catch (error) {
            console.error('Failed to reset settings:', error);
            this.showNotification('Failed to reset settings', 'error');
        }
    }

    async testConnection() {
        const apiUrl = document.getElementById('apiUrl').value.trim();

        if (!this.isValidUrl(apiUrl)) {
            this.showNotification('Please enter a valid API URL first', 'error');
            return;
        }

        const testBtn = document.getElementById('testConnectionBtn');
        const originalText = testBtn.textContent;
        testBtn.textContent = '🔄 Testing...';
        testBtn.disabled = true;

        try {
            const response = await fetch(`${apiUrl}/status`, {
                method: 'GET',
                timeout: 10000
            });

            if (response.ok) {
                const data = await response.json();
                this.updateBackendStatus(true);
                this.showNotification(`✅ Connection successful! API version: ${data.version || 'Unknown'}`, 'success');
            } else {
                throw new Error(`HTTP ${response.status}`);
            }
        } catch (error) {
            this.updateBackendStatus(false);
            this.showNotification(`❌ Connection failed: ${error.message}`, 'error');
        } finally {
            testBtn.textContent = originalText;
            testBtn.disabled = false;
        }
    }

    async checkBackendStatus() {
        const settings = await this.getStoredSettings();

        try {
            const response = await fetch(`${settings.apiUrl}/status`, {
                method: 'GET',
                timeout: 5000
            });

            this.updateBackendStatus(response.ok);
        } catch (error) {
            this.updateBackendStatus(false);
        }
    }

    updateBackendStatus(isOnline) {
        const statusElement = document.getElementById('backendStatus');
        const indicator = statusElement.querySelector('.status-indicator');

        if (isOnline) {
            indicator.className = 'status-indicator status-online';
            statusElement.innerHTML = '<span class="status-indicator status-online"></span>Online';
        } else {
            indicator.className = 'status-indicator status-offline';
            statusElement.innerHTML = '<span class="status-indicator status-offline"></span>Offline';
        }
    }

    validateUrl(event) {
        const input = event.target;
        const isValid = this.isValidUrl(input.value);

        if (input.value && !isValid) {
            input.style.borderColor = '#ff4444';
            input.style.boxShadow = '0 0 8px rgba(255, 68, 68, 0.3)';
        } else {
            input.style.borderColor = 'rgba(0, 255, 136, 0.3)';
            input.style.boxShadow = '';
        }
    }

    async toggleContextMenu(event) {
        if (event.target.checked) {
            await this.enableContextMenu();
        } else {
            await this.disableContextMenu();
        }
    }

    async enableContextMenu() {
        try {
            await chrome.contextMenus.create({
                id: 'detectSteganography',
                title: '🔍 Detect Steganography',
                contexts: ['image']
            });
        } catch (error) {
            console.error('Failed to create context menu:', error);
        }
    }

    async disableContextMenu() {
        try {
            await chrome.contextMenus.remove('detectSteganography');
        } catch (error) {
            console.error('Failed to remove context menu:', error);
        }
    }

    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const text = document.getElementById('notificationText');

        notification.className = `notification ${type}`;
        text.textContent = message;
        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 4000);
    }

    async requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                this.showNotification('Notification permissions granted!', 'success');
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new SettingsManager();
});
