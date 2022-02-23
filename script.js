let grid = []

for (let i = 0; i<9; i++){
    grid[i] = [];
    for (let j = 0; j<9; j++){
        const ran = Math.round(Math.random())
        if ( Math.round(Math.random()) === 1) 
            grid[i][j] = null
        else 
            grid[i][j] = Math.floor(Math.random()* (9 - 1) ) +1

    }
}

let gridWrapper = document.getElementById("grid-wrapper");
for (let i = 0; i<9; i++){
    for (let j = 0; j<9; j++){
        if (grid[i][j]===null)
            gridWrapper.insertAdjacentHTML("beforeend", `<input value="" type="text"/>`)
        else {
            gridWrapper.insertAdjacentHTML("beforeend", `<span>${grid[i][j]}</span>`)
        }
    }
    gridWrapper.insertAdjacentHTML("beforeend", `<br/>`)

}