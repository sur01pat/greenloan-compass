const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  exportPDF: (report) => ipcRenderer.invoke("export-pdf", report)
});
