# Quick Snippets

A lightweight, snappy text snippet manager for Windows.

## Features

- **Global hotkey** (Alt+Space by default) to instantly bring up search
- **Fuzzy search** across snippet text and tags
- **Primary tags** float to top of search results
- **One-click copy** (Enter or Ctrl+C)
- **Auto-close option** with visual feedback
- **Portable** - runs from single folder, no installation needed

## Setup

1. Install Node.js (https://nodejs.org)
2. Extract files to a folder
3. Open terminal in that folder
4. Run: `$env:NODE_EXTRA_CA_CERTS="C:\Certs\aci-ca-certs-all.crt"`.  See [tools workstation](https://dev.azure.com/acibillerportfolio/ACI%20Biller/_git/tools-workstation) for details.
4. Run: `npm install`
5. Run: `npm start`

## Building Portable .exe

```bash
npm run build
```

This creates a portable executable in the `dist` folder that you can run without installing.

## Usage

### Quick Search
- Press **Alt+Space** (customizable)
- Type to search
- Use **Arrow Keys** to navigate
- Press **Enter** or **Ctrl+C** to copy
- Press **Esc** to close

### Managing Snippets
- Right-click tray icon → Settings
- Or click "Manage Snippets" in search window
- Add snippet: provide text and tags
- Click any tag to make it primary (appears first in search)

### Tips
- Primary tags match exact searches and float to top
- Tags are searchable just like snippet text
- Uncheck "Auto-close after copy" to keep window open
- Data stored in: `%AppData%/quick-snippets/snippets.json`

## File Structure

```
quick-snippets/
├── package.json       # Dependencies and build config
├── main.js           # Electron main process
├── index.html        # Search window
├── settings.html     # Settings/management window
└── icon.png          # Tray icon (you need to add this)
```

## Icon

You need to provide an `icon.png` file (16x16 or 32x32 px) for the system tray. Use any simple icon or create one at https://www.favicon-generator.org/

## Requirements

- Windows 10/11
- Node.js 16+ (for development)
- No requirements for the built .exe