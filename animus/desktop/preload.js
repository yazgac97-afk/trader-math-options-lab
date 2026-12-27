const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('spreadDeskSecure', { get: () => ipcRenderer.invoke('key:get'), set: (v) => ipcRenderer.invoke('key:set', v), zoom: (v) => ipcRenderer.invoke('zoom:set', v) });
