var list = document.getElementById("sizeList")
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