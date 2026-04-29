# 🛡️ Stegano-Secure Chrome Extension Installation

## Quick Installation Guide

### Step 1: Enable Developer Mode

1. Open Chrome browser
2. Go to `chrome://extensions/`
3. Toggle "Developer mode" ON (top-right corner)

### Step 2: Load Extension

1. Click "Load unpacked" button
2. Navigate to and select the `extension` folder
3. Click "Select Folder"

### Step 3: Verify Installation

- Extension should appear in your extensions list
- Extension icon should be visible in toolbar
- Status should show "Active"

## ✅ Success Indicators

If installation was successful, you should see:

- 🛡️ Stegano-Secure icon in Chrome toolbar
- No error messages in the extensions page
- Extension shows as "Active" and "Enabled"

## ⚠️ Troubleshooting

### Common Issues

**"Could not load manifest"**

- Ensure you selected the correct `extension` folder
- Check that `manifest.json` exists in the selected folder

**"Error in event handler"**

- Refresh the extension by clicking the reload button
- Check Chrome developer console for specific errors

**Icons not loading**

- Verify `icons/` folder contains all required icon files
- Try reloading the extension

### Testing the Extension

1. **Basic Test**: Click the extension icon - popup should open
2. **Backend Test**: Go to Settings → Test Connection
3. **Feature Test**: Try encoding a simple message

## 🔧 Development Mode

If you're developing or modifying the extension:

1. Make your changes to the files
2. Go to `chrome://extensions/`
3. Click the refresh/reload button on the Stegano-Secure extension
4. Test your changes

## 📋 Requirements

- Chrome Browser (Version 88+)
- Stegano-Secure backend server running (for full functionality)
- Developer mode enabled in Chrome

## 🆘 Need Help?

If you encounter issues:

1. Check the Chrome developer console (F12)
2. Verify all files are present in the extension folder
3. Ensure your backend server is running on the correct port
4. Try disabling/re-enabling the extension

---

**Ready to secure your communications? Start by clicking the 🛡️ icon in your toolbar!**
