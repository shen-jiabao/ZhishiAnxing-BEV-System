const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

ipcMain.on('quit-app', () => {
  BrowserWindow.getFocusedWindow()?.close();
});

let mainWindow;
let serverProcess;

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    // frame: false,
    // autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.cjs'),
      sandbox: true
    }
  });

  // 隐藏菜单栏
  mainWindow.setMenuBarVisibility(false);

  // 加载前端页面（根据打包环境选择不同路径）
  if (app.isPackaged) {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  } else {
    mainWindow.loadURL('http://localhost:5173'); // 开发环境地址（vite 默认端口）
    // mainWindow.webContents.openDevTools(); // 开发时可选打开
  }
}

function startServer() {
  const serverPath = app.isPackaged
    ? path.join(process.resourcesPath, 'server-dist', 'backend', 'server.js')
    : path.join(__dirname, '../server-dist/backend/server.js');

  serverProcess = spawn('node', [serverPath], {
    stdio: 'pipe',
    detached: true,
    windowsHide: true,
    env: {
      ...process.env,
      NODE_ENV: app.isPackaged ? 'production' : 'development',
      RESOURCE_PATH: app.isPackaged
        ? path.join(process.resourcesPath, 'server-dist')
        : path.join(__dirname, '../server-dist')
    }
  });

  serverProcess.on('error', (err) => {
    console.error('Failed to start server:', err);
  });
}

app.whenReady().then(() => {
  startServer(); // 启动后端服务器
  createWindow(); // 创建前端窗口

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    if (serverProcess) serverProcess.kill(); // 关闭时终止服务器进程
    app.quit();
  }
});