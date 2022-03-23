const { ipcRenderer } = require("electron");

const newGameBtn = document.getElementById("new-game-btn");
newGameBtn.addEventListener("click", () => {
  ipcRenderer.send("msg", "test data");
  window.location.replace("../new-game-page/index.html");
});
const continueBtn = document.getElementById("continue-btn");
continueBtn.addEventListener("click", async () => {
  window.location.replace("../continue-page/index.html");
});
