// electron/preload.cjs
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  quitApp: () => ipcRenderer.send('quit-app'),
  // 可扩展更多安全的 IPC 通信方法
});