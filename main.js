const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("node:path");
const si = require("systeminformation");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 720,
    minWidth: 760,
    minHeight: 560,
    title: "My Computer Book",
    backgroundColor: "#f4f0e9",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile(path.join(__dirname, "renderer", "index.html"));
}

ipcMain.handle("system:get-info", async () => {
  const [os, cpu, graphics, mem, disks, layout] = await Promise.all([
    si.osInfo(),
    si.cpu(),
    si.graphics(),
    si.mem(),
    si.fsSize(),
    si.cpuLayout()
  ]);

  const gpuNames = (graphics.controllers || [])
    .map(item => item.model || item.name)
    .filter(Boolean);

  return {
    os: `${os.distro || os.platform} ${os.release || ""}`.trim(),
    arch: os.arch,
    hostname: os.hostname,
    cpu: [cpu.manufacturer, cpu.brand].filter(Boolean).join(" "),
    cpuCores: layout.length || cpu.cores,
    gpu: gpuNames.length ? gpuNames.join(", ") : "Not detected",
    ramTotal: mem.total,
    ramAvailable: mem.available,
    disks: (disks || []).map(disk => ({
      mount: disk.mount,
      filesystem: disk.fs,
      size: disk.size,
      used: disk.used
    }))
  };
});

ipcMain.handle("settings:open", async (_event, page) => {
  const allowed = {
    sound: "ms-settings:sound",
    display: "ms-settings:display"
  };
  if (!allowed[page]) return false;
  await shell.openExternal(allowed[page]);
  return true;
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
