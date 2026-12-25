/* Vynoriq Promita: Electron main process. The window has no internet access of its own; only this process talks to
 * the internet, and only for two things: the user's own AI keys (when they use AI) and the update check on vynoriq.com.
 * Prompts are kept in the app's own storage; files are opened and saved only through dialogs. */
const { app, BrowserWindow, dialog, ipcMain, Menu, shell, session } = require('electron');
const fs = require('fs');
const path = require('path');
const ai = require('./ai.cjs');
const { createUpdater } = require('./updater.cjs');

const APP = 'Vynoriq Promita';
const PRODUCT = 'promita';
let win; let closing = false; let jobs = 0;
const ICON = path.join(__dirname, '..', 'build', 'icon.ico');
const PAGE = path.join(__dirname, '..', 'dist', 'index.html');
const SITES = /^https:\/\/([a-z0-9-]+\.)*(vynoriq\.com|claude\.ai|claude\.com|anthropic\.com|openai\.com|chatgpt\.com|google\.com|gemini\.google\.com|aistudio\.google\.com|notebooklm\.google\.com|ai\.google\.dev|github\.com|midjourney\.com|meta\.ai|perplexity\.ai|copilot\.microsoft\.com|microsoft\.com|youtube\.com|fiverr\.com|upwork\.com|payoneer\.com|capcut\.com|blackmagicdesign\.com|canva\.com|deepseek\.com|x\.ai|mistral\.ai|grok\.com|facebook\.com|tiktok\.com|instagram\.com|labs\.google|sora\.com|support\.google\.com|help\.openai\.com|platform\.openai\.com)(\/|$)/i;
const SELF = !app.isPackaged && process.env.PROMITA_SHOTS; // dev only: screenshot run

if (SELF) app.setPath('userData', path.join(SELF, '_profile')); // screenshots never touch the real profile

function themeColours(dark) { return dark ? { color: '#070d17', symbolColor: '#b8c2d3' } : { color: '#f4f6fa', symbolColor: '#3b4152' }; }

function createWindow() {
  win = new BrowserWindow({
    width: 1480, height: 920, minWidth: 1040, minHeight: 640, backgroundColor: '#0a111d', show: false, title: APP, icon: ICON,
    titleBarStyle: 'hidden', titleBarOverlay: { ...themeColours(true), height: 40 },
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: true, preload: path.join(__dirname, 'preload.cjs') },
  });
  win.loadFile(PAGE);
  win.once('ready-to-show', () => { if (!SELF) win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { if (SITES.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.on('context-menu', (_e, p) => {
    const items = [];
    if (p.misspelledWord) {
      for (const s of p.dictionarySuggestions.slice(0, 6)) items.push({ label: s, click: () => win.webContents.replaceMisspelling(s) });
      items.push({ label: 'Add to dictionary', click: () => win.webContents.session.addWordToSpellCheckerDictionary(p.misspelledWord) }, { type: 'separator' });
    }
    if (p.isEditable) items.push({ role: 'cut', enabled: p.editFlags.canCut }, { role: 'copy', enabled: p.editFlags.canCopy }, { role: 'paste', enabled: p.editFlags.canPaste }, { type: 'separator' }, { role: 'selectAll' });
    else if (p.selectionText) items.push({ role: 'copy' });
    if (items.length) Menu.buildFromTemplate(items).popup({ window: win });
  });
  win.on('close', () => { closing = true; });
  win.on('closed', () => { win = null; });
}

function menu() {
  const send = (ch) => () => win && win.webContents.send('menu', ch);
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { label: 'File', submenu: [
      { label: 'New prompt', accelerator: 'CmdOrCtrl+N', click: send('new') }, { label: 'Import…', accelerator: 'CmdOrCtrl+O', click: send('import') },
      { label: 'Export prompt…', accelerator: 'CmdOrCtrl+S', click: send('export') }, { type: 'separator' }, { role: 'quit', label: 'Exit' },
    ] },
    { label: 'Edit', submenu: [{ role: 'undo' }, { role: 'redo' }, { type: 'separator' }, { role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }, { type: 'separator' }, { label: 'Search…', accelerator: 'CmdOrCtrl+K', click: send('search') }] },
    { label: 'View', submenu: [{ role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, ...(app.isPackaged ? [] : [{ role: 'reload' }, { role: 'toggleDevTools' }])] },
    { label: 'Help', submenu: [{ label: 'Check for updates', click: send('update') }, { label: 'Source code on GitHub', click: () => shell.openExternal('https://github.com/vynoriq/promita') }, { type: 'separator' }, { label: `About ${APP}`, click: send('about') }] },
  ]));
}

const safeName = (s, ext) => (String(s || 'prompt').replace(/[\\/:*?"<>|]+/g, '-').trim().slice(0, 80) || 'prompt') + ext;

app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(false));
  ai.init(app.getPath('userData'));
  ipcMain.handle('ai-status', () => ai.status());
  ipcMain.handle('ai-set-key', (_e, { provider, key }) => { try { return { ok: true, ...ai.setKey(provider, key) }; } catch (e) { return { ok: false, error: e.message }; } });
  ipcMain.handle('ai-models', (_e, provider) => ai.models(provider));
  ipcMain.handle('ai-call', async (_e, r) => { jobs++; try { return await ai.call(r || {}); } finally { jobs--; } });
  ipcMain.handle('ai-count', (_e, r) => ai.countTokens(r || {}));
  ipcMain.handle('save-text', async (_e, { name, text, ext }) => {
    const e = ['.vprompt', '.md', '.txt', '.json'].includes(ext) ? ext : '.txt';
    const r = await dialog.showSaveDialog(win, { title: 'Save', defaultPath: safeName(name, e), filters: [{ name: e.slice(1).toUpperCase(), extensions: [e.slice(1)] }] });
    if (r.canceled || !r.filePath) return null; fs.writeFileSync(r.filePath, String(text)); return { path: r.filePath };
  });
  ipcMain.handle('open-text', async () => {
    const r = await dialog.showOpenDialog(win, { title: 'Import prompts', filters: [{ name: 'Prompts', extensions: ['vprompt', 'json', 'md', 'txt'] }], properties: ['openFile'] });
    if (r.canceled || !r.filePaths[0]) return null; const p = r.filePaths[0]; if (fs.statSync(p).size > 20e6) return { error: 'This file is larger than 20 MB.' };
    return { name: path.basename(p), text: fs.readFileSync(p, 'utf8') };
  });
  ipcMain.handle('open-site', (_e, url) => { if (SITES.test(String(url))) shell.openExternal(url); });
  ipcMain.handle('set-theme', (_e, dark) => { if (win && !win.isDestroyed()) try { win.setTitleBarOverlay(themeColours(!!dark)); } catch { /* not supported */ } });
  ipcMain.handle('version', () => app.getVersion());
  menu(); createWindow();

  if (SELF) {
    // dev only: write screenshots of each screen to PROMITA_SHOTS, then quit
    ipcMain.handle('shot', async (_e, name) => { const img = await win.webContents.capturePage(); fs.writeFileSync(path.join(SELF, String(name).replace(/[^\w-]/g, '') + '.png'), img.toPNG()); return true; });
    ipcMain.handle('shots-done', () => { closing = true; app.quit(); });
    win.setContentSize(1600, 960);
    win.webContents.once('did-finish-load', () => win.webContents.send('menu', 'shots'));
  }

  const toPage = (ch, d) => { if (win && !win.isDestroyed()) win.webContents.send(ch, d); };
  const updater = createUpdater({
    product: PRODUCT, current: app.getVersion(), dir: app.getPath('userData'), publicKey: fs.readFileSync(path.join(__dirname, 'update-public.pem'), 'utf8'),
    onChange: (s) => toPage('update-changed', s),
    beforeInstall: async () => (jobs > 0 ? 'An AI request is running. Update when it is finished.' : true), // prompts are saved as you type
    quit: () => { closing = true; app.quit(); },
  });
  ipcMain.handle('update-status', () => updater.status()); ipcMain.handle('update-check', () => updater.check()); ipcMain.handle('update-install', () => updater.install()); ipcMain.handle('update-auto', (_e, on) => updater.setAuto(on === true));
  if (app.isPackaged) updater.start();
});
app.on('window-all-closed', () => app.quit());
