const newGameBtn = document.getElementById("new-game-btn");
newGameBtn.addEventListener("click", () => {
  window.location.replace("../new-game-settings/index.html");
});
const continueBtn = document.getElementById("continue-btn");
continueBtn.addEventListener("click", async () => {
  window.location.replace("../continue-page/index.html");
});
const loadGameBtn = document.getElementById("load-game-btn");
loadGameBtn.addEventListener("click", async () => {
  window.location.replace("../load-game-form-page/index.html");
});
