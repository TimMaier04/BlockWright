const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    runTest: (testConfig) => ipcRenderer.send('run-test', testConfig),
    onTestFinished: (callback) => ipcRenderer.on('test-finished', (_event, result) => callback(result))
});