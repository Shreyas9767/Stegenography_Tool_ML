# 🛡️ Stegano-Secure Chrome Extension

Advanced steganography detection and encoding Chrome extension for cybersecurity professionals.

## Features

### 🔒 Steganography Operations

- **Encode Messages**: Hide encrypted text in images using AES + LSB steganography
- **Decode Messages**: Extract and decrypt hidden messages from steganographic images
- **Multiple Formats**: Support for PNG, JPG, BMP, WEBP, and GIF images

### 🔍 ML-Powered Detection

- **Page Scanning**: Automatically detect steganographic content on web pages
- **Right-Click Analysis**: Analyze any image with a simple right-click
- **Real-time Indicators**: Visual overlays showing detection results
- **Confidence Scoring**: ML confidence levels for detection accuracy

### ⚙️ Advanced Features

- **Customizable Settings**: Configure API endpoints, detection sensitivity, and notifications
- **Batch Processing**: Scan multiple images simultaneously
- **Cross-Platform**: Works with local backend server or cloud deployment
- **Privacy-Focused**: All processing done locally or on your chosen server

## Installation

### 1. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" in the top right
3. Click "Load unpacked" and select the `extension` folder
4. The Stegano-Secure extension should now appear in your toolbar

### 2. Setup Backend Server

Make sure your Stegano-Secure backend server is running:

```bash
cd backend
pip install -r requirements.txt
python app.py
```

### 3. Configure Extension

1. Click the extension icon in your toolbar
2. Go to Settings (⚙️ button)
3. Set your API URL (default: `http://localhost:5000/api`)
4. Test the connection to ensure everything is working

## Usage

### Encoding Messages

1. Click the extension icon
2. Switch to the "Encode" tab
3. Enter your secret message
4. Optionally set an encryption password
5. Select a cover image
6. Click "Encode & Encrypt"
7. Download the steganographic image

### Decoding Messages

1. Click the extension icon
2. Switch to the "Decode" tab
3. Enter the decryption password (if used during encoding)
4. Select the steganographic image
5. Click "Decode & Decrypt"
6. Copy the revealed message

### Detection Features

1. **Page Scanning**: Click "Scan Current Page" to analyze all images
2. **Right-Click Detection**: Right-click any image → "Detect Steganography"
3. **Auto-Detection**: Enable in settings for automatic page scanning

## Keyboard Shortcuts

- `Ctrl + Shift + S`: Scan all images on current page
- `Ctrl + Shift + E`: Open extension popup

## Security Features

### 🔐 Encryption

- **AES-256 Encryption**: Military-grade encryption for message security
- **PBKDF2 Key Derivation**: Secure password-based key generation
- **Salt Protection**: Prevents rainbow table attacks

### 🛡️ Privacy

- **Local Processing**: No data sent to external servers (unless configured)
- **Secure Storage**: Extension settings encrypted in browser storage
- **No Tracking**: Zero telemetry or user tracking

### 🔍 Detection Algorithms

- **LSB Analysis**: Least Significant Bit pattern detection
- **Statistical Methods**: Chi-square and frequency analysis
- **ML Classification**: Machine learning-based suspicious content detection

## Configuration Options

### API Settings

- **Backend URL**: Your Stegano-Secure server endpoint
- **Web App URL**: Link to the full web application
- **Connection Timeout**: API request timeout settings

### Detection Settings

- **Auto-Detect**: Automatically scan images on page load
- **Visual Indicators**: Show detection results as image overlays
- **Right-Click Menu**: Enable context menu detection option

### Performance Settings

- **Concurrent Scans**: Number of simultaneous image analyses
- **Scan Timeout**: Maximum time per image analysis
- **Cache Results**: Store detection results to avoid re-scanning

## Supported Image Formats

| Format | Encoding | Decoding | Detection |
| ------ | -------- | -------- | --------- |
| PNG    | ✅       | ✅       | ✅        |
| JPG    | ✅       | ✅       | ✅        |
| BMP    | ✅       | ✅       | ✅        |
| WEBP   | ✅       | ✅       | ✅        |
| GIF    | ✅       | ✅       | ✅        |
 ! gif becomes a steg-png later.

## API Integration

The extension communicates with your backend server via REST API:

```javascript
// Encoding endpoint
POST /api/encode
Content-Type: multipart/form-data
{
  image: File,
  message: string,
  password: string
}

// Decoding endpoint
POST /api/decode
Content-Type: multipart/form-data
{
  image: File,
  password: string
}

// Status check
GET /api/status
```

## Troubleshooting

### Connection Issues

1. Verify backend server is running on correct port
2. Check API URL in extension settings
3. Ensure CORS is enabled on backend
4. Test connection using the "Test Connection" button

### Detection Problems

1. Ensure images are supported formats
2. Check image file size (max 10MB recommended)
3. Verify ML model is loaded on backend
4. Try adjusting detection sensitivity in settings

### Performance Issues

1. Reduce concurrent scan limit in settings
2. Increase scan timeout for large images
3. Close unnecessary browser tabs
4. Clear extension cache in Chrome settings

## Development

### File Structure

```
extension/
├── manifest.json          # Extension configuration
├── popup.html            # Main popup interface
├── popup.js              # Popup functionality
├── popup.css             # Popup styling
├── background.js         # Background service worker
├── content.js            # Content script for page interaction
├── content.css           # Content script styles
├── settings.html         # Settings page
├── settings.js           # Settings functionality
├── icons/                # Extension icons
└── README.md            # This file
```

### Key Components

- **Popup**: Main user interface for encoding/decoding
- **Background Script**: Handles context menus and notifications
- **Content Script**: Manages page scanning and image analysis
- **Settings Page**: Configuration and preferences

## Contributing

 Contributions and enhancements are welcome to improve functionality, user experience, and platform capabilities.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

**Please ensure:**
- Code is clean and documented
- No breaking changes without discussion
- Commit messages are clear

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Security Notice

This extension is designed for educational and professional cybersecurity purposes. Always ensure you have proper authorization before analyzing images that don't belong to you.

---

**Designed and developed by Anurag Arote :
                            Shreyas Mhoire :  
