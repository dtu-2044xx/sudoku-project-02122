const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

ipcMain.on("msg", (event, data) => {
  console.warn("from main");
  event.reply("msg", "reply from main");
  event.sender.send("msg", "send from main");
});
const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: true,
      contextIsolation: false,
    },
  });
  mainWindow.loadFile("./src/pages/start-page/index.html");
};

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
