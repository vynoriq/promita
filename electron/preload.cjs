const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('promita', {
  aiStatus: () => ipcRenderer.invoke('ai-status'),
  aiSetKey: (provider, key) => ipcRenderer.invoke('ai-set-key', { provider, key }),
  aiModels: (provider) => ipcRenderer.invoke('ai-models', provider),
  aiCall: (req) => ipcRenderer.invoke('ai-call', req),
  aiCount: (req) => ipcRenderer.invoke('ai-count', req),
  saveText: (name, text, ext) => ipcRenderer.invoke('save-text', { name, text, ext }),
  openText: () => ipcRenderer.invoke('open-text'),
  win: (a) => ipcRenderer.send('win', a),
  openSite: (url) => ipcRenderer.invoke('open-site', url),
  setTheme: (dark) => ipcRenderer.invoke('set-theme', dark === true),
  version: () => ipcRenderer.invoke('version'),
  shot: (name) => ipcRenderer.invoke('shot', name),
  shotsDone: () => ipcRenderer.invoke('shots-done'),
  onMenu: (fn) => ipcRenderer.on('menu', (_e, d) => fn(d)),
});

/* One-click updates. The page can only ask, start and switch: it never passes a web address or a file path. */
contextBridge.exposeInMainWorld('vyUpdate', {
  status: () => ipcRenderer.invoke('update-status'),
  check: () => ipcRenderer.invoke('update-check'),
  install: () => ipcRenderer.invoke('update-install'),
  setAuto: (on) => ipcRenderer.invoke('update-auto', on === true),
  onChange: (fn) => ipcRenderer.on('update-changed', (_e, s) => fn(s)),
});
