// Backend for the new game settings page
// Written by Gustav

// The dropdown list containing the available board sizes
var list = document.getElementById("sizeList")

// Each button sends the choosen board size and difficulty to the game page, which then creates the game with those parameters.
const easyBtn = document.getElementById("easy-game");
easyBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','easy');
    sessionStorage.setItem('boardSize', list.options[list.selectedIndex].text)
    window.location.replace("../game-page/index.html");
});
const medBtn = document.getElementById("medium-game");
medBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','medium');
    sessionStorage.setItem('boardSize', list.options[list.selectedIndex].text)
    window.location.replace("../game-page/index.html");
});
const hardBtn = document.getElementById("hard-game");
hardBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','hard');
    sessionStorage.setItem('boardSize', list.options[list.selectedIndex].text)
    window.location.replace("../game-page/index.html");
});