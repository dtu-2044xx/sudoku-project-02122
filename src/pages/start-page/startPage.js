const newGameBtn = document.getElementById("new-game-btn");
newGameBtn.addEventListener("click", () => {
    sessionStorage.setItem("GameCreationMode", "New Game")
	window.location.replace("../new-game-page/index.html");
});
const importBtn = document.getElementById("import-btn");
importBtn.addEventListener("click", () => {
	window.location.replace("../import-page/index.html");
});
const continueBtn = document.getElementById("continue-btn");
continueBtn.addEventListener("click", () => {
    sessionStorage.setItem("GameCreationMode", "Continue Game");
	window.location.replace("../new-game-page/index.html");
})