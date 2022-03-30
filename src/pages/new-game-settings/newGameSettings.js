const easyBtn = document.getElementById("easy-game");
easyBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','easy');
    window.location.replace("../new-game-page/index.html");
});
const medBtn = document.getElementById("medium-game");
medBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','medium');
    window.location.replace("../new-game-page/index.html");
});
const hardBtn = document.getElementById("hard-game");
hardBtn.addEventListener("click", async () => {
    sessionStorage.setItem('difficulty','hard');
    window.location.replace("../new-game-page/index.html");
});