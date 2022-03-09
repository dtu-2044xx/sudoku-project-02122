import  Tile from  "./Tile.js"
let solutions = []

let grid = [
    [5, 0, 7, 6, 9, 0, 0, 0, 2],
    [9, 3, 0, 0, 0, 2, 7, 4, 5],
    [0, 0, 0, 3, 0, 7, 1, 0, 0],
    [0, 4, 5, 0, 6, 0, 3, 0, 8],
    [2, 0, 0, 4, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 8, 1, 0, 2, 0],
    [0, 0, 9, 0, 2, 0, 0, 1, 3],
    [3, 0, 0, 0, 0, 6, 0, 5, 7],
    [7, 0, 0, 1, 3, 0, 9, 8, 4]
]
/*[
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
]*/

/*[
    [3, 0, 4, 0],
    [0, 1, 0, 2],
    [0, 4, 0, 3],
    [2, 0, 1, 0]
]*/

/*[
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0]
]*/

for (let r = 0; r < grid.length; r++){
    for (let c = 0; c < grid.length; c++){
        if (grid[r][c] === 0)
            grid[r][c] = new Tile(r, c, null, "", "", true)
        else
            grid[r][c] = new Tile(r, c, grid[r][c], "", "", false)
    }
}
displayBoard(grid)

let btn = document.getElementById("solveForMe")
btn.addEventListener("click", ()=>bruteforce(grid))

function getInputTiles(board) {
    let inputTilesList = []
    for (let r = 0; r < board.length; r++){
        for (let c = 0; c < board.length; c++){
            if (board[r][c].getIsTextfield())
                inputTilesList.push(board[r][c])
        }
    }
    return inputTilesList
}

function generateRelatedTiles(board) {
    for (let r = 0; r < board.length; r++){
        for (let c = 0; c< board.length; c++){
            let relatedTilesList = []
            for (let i=0; i< Math.sqrt(board.length); i++) {
                for (let l=0; l < Math.sqrt(board.length); l++) {
                    let boxRCoord = r - (r % (Math.sqrt(board.length))) + i
                    let boxCCoord = c - (c % (Math.sqrt(board.length))) + l

                    if (!(c === boxCCoord && r === boxRCoord)) 
                        relatedTilesList.push(board[boxRCoord][boxCCoord])
                }
            }

            for (let i=0; i<board.length; i++) {
                if (!((r == i) || relatedTilesList.includes(board[i][c])))
                    relatedTilesList.push(board[i][c])
                if (!((c == i) || relatedTilesList.includes(board[r][i])))
                    relatedTilesList.push(board[r][i])
            }
            board[r][c].setRelatedTiles(relatedTilesList)
        }
    }
}
generateRelatedTiles(grid)

function displayBoard(board) {
    let gridWrapper = document.getElementById("grid-wrapper");
    for (let i = 0; i < board.length; i++){
        for (let j = 0; j < board.length; j++){
            if (grid[i][j].getValue()===null)
                gridWrapper.insertAdjacentHTML("beforeend", `<input value="" type="text"/>`)
            else {
                gridWrapper.insertAdjacentHTML("beforeend", `<span>${grid[i][j].getValue()}</span>`)
            }
        }
        gridWrapper.insertAdjacentHTML("beforeend", `<br/>`)
    }
}

function checkBoard(board){
    for (let r = 0; r < board.length; r++){
        for (let c = 0; c < board.length; c++){
            if (!board[r][c].validValue())
                return false
        }
    }
    return true
}

function boardToString(board){
    let output = "" + Math.sqrt(board.length) + ";" + Math.sqrt(board.length) + "\n"
    for (let r = 0; r < board.length; r++){
        output += board[r][0].value
        for (let c = 1; c < board.length; c++){
            output += ";" + board[r][c].value
        }
        output += "\n"
    }
    return output
}

function bruteforce(board) {
    let tiles = getInputTiles(board)
    let i = 0
    while (true) {
        if (i === -1)
            break
        do {
            if (!(tiles[i].increaseValue())) {
                i -= 2
                break
            }
        } while (!tiles[i].validValue());
        if (checkBoard(board)) {
            solutions[solutions.length] = boardToString(board)
            i--
        }
        i++
    }
    console.log("Amount of solutions: " + solutions.length)
    console.log(solutions)
    displayBoard(board)
}

