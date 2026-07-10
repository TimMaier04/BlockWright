import { app, BrowserWindow, ipcMain } from 'electron';
import { TestRunner } from '../runner/TestRunner.js';
import path from 'path';
import { TestConfig } from '../runner/ITestConfig.js';

let mainWindow: BrowserWindow;

const rootPath = app.getAppPath();

function createWindow() {
  mainWindow = new BrowserWindow({width: 1920,   
                                  height: 1080,
                                  // remove the default titlebar
                                  titleBarStyle: 'hidden',
                                  // expose window controls in Windows/Linux
                                  ...(process.platform !== 'darwin' ? { titleBarOverlay: true } : {}),
                                  webPreferences: {preload: path.join(rootPath, 'dist', 'preload.js')}});
  mainWindow.loadFile(path.join(rootPath, 'dist', 'renderer', 'index.html'));
}

app.whenReady().then(createWindow);

ipcMain.on('run-test', async (event, testConfig: TestConfig) => {
      let result = await new TestRunner().start(testConfig);
      event.reply('test-finished', result);
});
