document.write(`
    <div id="home-button-div">
        <button id="home-button" class="game-page-btn">Home</button>
    </div>
`)
document.getElementById("home-button").addEventListener("click", function() {
    sessionStorage.clear()
    window.location.replace("../start-page/index.html")
})