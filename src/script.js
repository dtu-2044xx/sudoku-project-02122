import  Tile from  "./Tile.js"
import Board from "./Board.js"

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
/*nakedQuadsBoard(not solvable)[
    [0, 0, 0, 0, 3, 0, 0, 8, 6],
    [0, 0, 0, 0, 2, 0, 0, 4, 0],
    [0, 9, 0, 0, 7, 8, 5, 2, 0],
    [3, 7, 1, 8, 5, 6, 2, 9, 4],
    [9, 0, 0, 1, 4, 2, 3, 7, 5],
    [4, 0, 0, 3, 9, 7, 6, 1, 8],
    [2, 0, 0, 7, 0, 3, 8, 5, 9],
    [0, 3, 9, 2, 0, 5, 4, 6, 7],
    [7, 0, 0, 9, 0, 4, 1, 3, 2]
]*/
/*nakedTripleBoard(solvable)[
    [0, 7, 0, 4, 0, 8, 0, 2, 9],
    [0, 0, 2, 0, 0, 0, 0, 0, 4],
    [8, 5, 4, 0, 2, 0, 0, 0, 7],
    [0, 0, 8, 3, 7, 4, 2, 0, 0],
    [0, 2, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 3, 2, 6, 1, 7, 0, 0],
    [0, 0, 0, 0, 9, 3, 6, 1, 2],
    [2, 0, 0, 0, 0, 0, 4, 0, 3],
    [1, 3, 0, 6, 4, 2, 0, 7, 0]
]*/

/*nakedPairBoard(solvable)[
    [4, 0, 0, 0, 0, 0, 9, 3, 8],
    [0, 3, 2, 0, 9, 4, 1, 0, 0],
    [0, 9, 5, 3, 0, 0, 2, 4, 0],
    [3, 7, 0, 6, 0, 9, 0, 0, 4],
    [5, 2, 9, 0, 0, 1, 6, 7, 3],
    [6, 0, 4, 7, 0, 3, 0, 9, 0],
    [9, 5, 7, 0, 0, 8, 3, 0, 0],
    [0, 0, 3, 9, 0, 0, 4, 0, 0],
    [2, 4, 0, 0, 3, 0, 7, 0, 9]
]*/

/*solvable[
    [5, 0, 7, 6, 9, 0, 0, 0, 2],
    [9, 3, 0, 0, 0, 2, 7, 4, 5],
    [0, 0, 0, 3, 0, 7, 1, 0, 0],
    [0, 4, 5, 0, 6, 0, 3, 0, 8],
    [2, 0, 0, 4, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 8, 1, 0, 2, 0],
    [0, 0, 9, 0, 2, 0, 0, 1, 3],
    [3, 0, 0, 0, 0, 6, 0, 5, 7],
    [7, 0, 0, 1, 3, 0, 9, 8, 4]
]*/

/*not solvable but makes progress[
    [0, 0, 5, 4, 0, 0, 0, 0, 0],
    [0, 3, 0, 0, 0, 5, 0, 7, 6],
    [0, 0, 0, 0, 0, 0, 0, 2, 0],
    [7, 0, 0, 8, 0, 0, 0, 6, 1],
    [0, 0, 0, 0, 0, 6, 2, 0, 0],
    [0, 1, 0, 0, 0, 0, 4, 0, 0],
    [0, 7, 0, 0, 0, 4, 0, 5, 3],
    [0, 0, 0, 0, 0, 0, 1, 0, 0],
    [8, 0, 0, 0, 9, 0, 0, 0, 0]
]*/
/*solvable[
    [3, 7, 0, 0, 6, 2, 0, 0, 0],
    [0, 2, 9, 1, 0, 0, 7, 0 ,0],
    [5, 0, 1, 0, 0, 0, 9, 2, 8],
    [8, 0, 0, 4, 9, 6, 1, 0, 7],
    [0, 4, 0, 0, 1, 0, 0, 9, 6],
    [1, 0, 6, 7, 5, 3, 0, 0, 4],
    [9, 8, 4, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 3, 0],
    [6, 1, 0, 0, 2, 0, 5, 4, 0]
]*/
/*solvable[
    [3, 0, 4, 0],
    [0, 1, 0, 2],
    [0, 4, 0, 3],
    [2, 0, 1, 0]
]*/

/*not solvable at all[
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
]*/

/*not solvable at all[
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
            grid[r][c] = new Tile(r, c, null, "", true, grid.length)
        else
            grid[r][c] = new Tile(r, c, grid[r][c], "", false, grid.length)
    }
}

function displayBoard() {
    const board = new Board(grid)
    board.generateRelatedTiles()
    let gridWrapper = document.getElementById("grid-wrapper");
    for (let i = 0; i < grid.length; i++){
        for (let j = 0; j < grid.length; j++){
            if (board.getBoard()[i][j].getValue()===null)
                gridWrapper.insertAdjacentHTML("beforeend", `<input value="" type="text"/>`)
            else {
                gridWrapper.insertAdjacentHTML("beforeend", `<span>${board.getBoard()[i][j].getValue()}</span>`)
            }
        }
        gridWrapper.insertAdjacentHTML("beforeend", `<br/>`)
    }
    console.log(board.initialBoardValidation().toString())
    let btn = document.getElementById("solveForMe")
    btn.addEventListener("click", ()=>{
        // board.bruteforce()
        // board.fillOneOptionTiles()
        board.assignCandidateListWithoutFillOneOptionTiles()
        while (true) {
            if (board.fillOneOptionTilesWithoutAssigningCandidateList())
                continue
            if (board.nakedCandidatesPair())
                continue
            if (board.nakedCandidatesTriple())
                continue
            if (board.nakedCandidatesQuads())
                continue
            break
        }
        console.log(board)
        console.log("Done with strategy 2: nakedCandidates.")
        displayBoard()
    })
}
displayBoard()

