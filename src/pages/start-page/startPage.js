const newGameBtn = document.getElementById("new-game-btn");
newGameBtn.addEventListener("click", () => {
  window.location.replace("../new-game-page/index.html");
});
const continueBtn = document.getElementById("continue-btn");
continueBtn.addEventListener("click", async () => {
  window.location.replace("../continue-page/index.html");
});
