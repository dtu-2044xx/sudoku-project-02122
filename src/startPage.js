
const newGameBtn = document.getElementById("new-game-btn")
newGameBtn.addEventListener("click", ()=>{
    window.location.replace("./index.html")
})
const continueBtn = document.getElementById("continue-btn")
continueBtn.addEventListener("click", ()=>{
    console.log("clicked")
    window.location.replace("./continue.html")
})