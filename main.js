const { app, BrowserWindow, globalShortcut, ipcMain, clipboard, Tray, Menu } = require('electron');
const path = require('path');
const fs = require('fs');

const DATA_FILE = path.join(app.getPath('userData'), 'snippets.json');
let mainWindow, settingsWindow, tray;

function loadData() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return { 
      snippets: [],
      settings: { autoCloseAfterCopy: true, hotkey: 'Alt+Space' }
    };
  }
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 500,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile('index.html');
  mainWindow.on('blur', () => mainWindow.hide());
}

function createSettingsWindow() {
  if (settingsWindow) {
    settingsWindow.focus();
    return;
  }

  settingsWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  settingsWindow.loadFile('settings.html');
  settingsWindow.on('closed', () => settingsWindow = null);
}

function showMainWindow() {
  const { screen } = require('electron');
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;
  
  mainWindow.setPosition(
    Math.floor((width - 600) / 2),
    Math.floor((height - 500) / 3)
  );
  
  mainWindow.show();
  mainWindow.webContents.send('focus-search');
}

function registerHotkey(hotkey) {
  globalShortcut.unregisterAll();
  globalShortcut.register(hotkey, showMainWindow);
}

app.whenReady().then(() => {
  createMainWindow();
  
  const data = loadData();
  registerHotkey(data.settings.hotkey);

  // Create tray icon if file exists
  const iconPath = path.join(__dirname, 'icon.png');
  if (fs.existsSync(iconPath)) {
    tray = new Tray(iconPath);
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: 'Show Snippets', click: showMainWindow },
      { label: 'Settings', click: createSettingsWindow },
      { type: 'separator' },
      { label: 'Quit', click: () => app.quit() }
    ]));
    tray.setToolTip('Quick Snippets');
  }
});

app.on('window-all-closed', (e) => e.preventDefault());

ipcMain.handle('get-data', () => loadData());

ipcMain.handle('save-data', (_, data) => {
  saveData(data);
  if (mainWindow) mainWindow.webContents.send('data-updated', data);
  if (settingsWindow) settingsWindow.webContents.send('data-updated', data);
  return true;
});

ipcMain.handle('copy-to-clipboard', (_, text) => {
  clipboard.writeText(text);
  return true;
});

ipcMain.on('hide-window', () => mainWindow.hide());

ipcMain.on('show-settings', () => createSettingsWindow());

ipcMain.on('update-hotkey', (_, hotkey) => registerHotkey(hotkey));