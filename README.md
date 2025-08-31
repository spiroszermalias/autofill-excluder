# Autofill Excluder

A Chromium-compatible browser extension that allows users to disable autofill functionality on specified websites for enhanced privacy and security.

## Features

- **Domain-based exclusion**: Add specific domains or URLs where autofill should be disabled
- **Easy management**: Simple popup interface to add and remove excluded sites
- **Automatic detection**: Content script automatically detects when you're on an excluded site
- **Comprehensive coverage**: Disables autofill on both form and input elements
- **Password protection**: Uses enhanced techniques to prevent password manager interference

## How It Works

The extension uses two main components:

1. **Popup Interface** (`popup.html` + `popup.js`): Provides a user-friendly interface to manage your list of excluded websites
2. **Content Script** (`content.js`): Runs on web pages to detect if the current site is in your exclusion list and disables autofill accordingly

When you visit a website that matches an excluded URL, the extension:
- Sets `autocomplete="off"` on all form elements
- Sets unique `autocomplete` values on input fields to prevent browser and password manager autofill
- Uses `new-password` for password fields (a technique to bypass browser autofill override)

## Installation

### From Source

1. Clone or download this repository
2. Open Chrome/Edge and navigate to `chrome://extensions/` (or `edge://extensions/`)
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory
5. The extension icon should appear in your browser toolbar

### Using the Extension

1. Click the extension icon in your browser toolbar
2. Enter a website URL (e.g., `https://www.example.com`) in the input field
3. Click "Add" or press Enter
4. The site will appear in your excluded sites list
5. Visit the website - autofill will now be disabled
6. To remove a site, click the trash icon next to it in the popup

## File Structure

```
autofill-excluder/
├── manifest.json          # Extension configuration
├── popup.html             # Popup interface HTML
├── popup.js               # Popup functionality
├── content.js             # Content script for disabling autofill
├── images/
│   └── icon128.png        # Extension icon
└── README.md              # This file
```

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: Only requires `storage` permission to save your excluded sites list
- **Storage**: Uses Chrome's sync storage to preserve settings across devices
- **Compatibility**: Works on all Chromium-based browsers (Chrome, Edge, Brave, etc.)

## Privacy & Security

- **No data collection**: The extension doesn't collect, transmit, or store any personal data
- **Local storage only**: Your excluded sites list is stored locally using Chrome's storage API
- **Minimal permissions**: Only requests the storage permission necessary for functionality
- **Open source**: All code is available for inspection in this repository

## Use Cases

- Prevent autofill on sensitive websites (banking, medical, etc.)
- Avoid accidental form completion on shared computers
- Maintain privacy when using public or work devices
- Prevent password managers from interfering with specific sites
- Control autofill behavior on a per-site basis

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source. Please check the repository for license details.