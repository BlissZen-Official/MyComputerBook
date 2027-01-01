const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("computerBook", {
  getSystemInfo: () => ipcRenderer.invoke("system:get-info"),
  openSettings: page => ipcRenderer.invoke("settings:open", page)
});
