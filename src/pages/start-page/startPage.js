const newGameBtn = document.getElementById("new-game-btn");
newGameBtn.addEventListener("click", () => {
	sessionStorage.setItem("GameCreationMode", "New Game")
	window.location.replace("../new-game-settings/index.html");
});
const loadGameBtn = document.getElementById("load-game-btn");
loadGameBtn.addEventListener("click", () => {
	sessionStorage.setItem("GameCreationMode", "Load Game");
	window.location.replace("../index.html");
});
const continueBtn = document.getElementById("continue-btn");
continueBtn.addEventListener("click", () => {
	sessionStorage.setItem("GameCreationMode", "Continue Game");
	window.location.replace("../new-game-page/index.html");
})
