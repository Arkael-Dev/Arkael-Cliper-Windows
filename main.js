const { app, BrowserWindow, shell, session } = require('electron');
const path = require('path');

const SITE_URL = 'https://arkaelcliper.us.ci/';

// Origin yang boleh dibuka sebagai jendela baru di dalam app:
// - situs Arkael Clipper sendiri
// - Google (login YouTube OAuth memakai accounts.google.com)
function isInternalUrl(url) {
  try {
    const u = new URL(url);
    if (u.origin === 'https://arkaelcliper.us.ci') return true;
    if (u.hostname === 'accounts.google.com') return true;
    if (u.hostname.endsWith('.google.com')) return true;
    if (u.hostname.endsWith('.googleapis.com')) return true;
    return false;
  } catch (e) {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'Arkael Clipper',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadURL(SITE_URL);

  // Popup / tautan baru:
  // - internal (Clipper / Google OAuth) -> buka sebagai jendela baru di dalam app
  // - eksternal (Telegram, YouTube, TikTok, dll.) -> buka di browser sistem
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isInternalUrl(url)) {
      return { action: 'allow' };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Download (hasil render klip): simpan otomatis ke folder Downloads
  // sistem dengan nama file asli, tanpa dialog save.
  session.defaultSession.on('will-download', (event, item) => {
    const fileName = item.getFilename();
    const downloadsPath = app.getPath('downloads');
    item.setSavePath(path.join(downloadsPath, fileName));
  });

  return win;
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
