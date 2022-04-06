import Tile from "../../Tile.js";
import Board from "../../Board.js";
const fs = require("fs")

let gameCreationMode = sessionStorage.getItem("GameCreationMode")
let grid;
if (gameCreationMode == "New Game") {
    grid = [
        [4, 0, 0, 0, 0, 0, 9, 3, 8],
        [0, 3, 2, 0, 9, 4, 1, 0, 0],
        [0, 9, 5, 3, 0, 0, 2, 4, 0],
        [3, 7, 0, 6, 0, 9, 0, 0, 4],
        [5, 2, 9, 0, 0, 1, 6, 7, 3],
        [6, 0, 4, 7, 0, 3, 0, 9, 0],
        [9, 5, 7, 0, 0, 8, 3, 0, 0],
        [0, 0, 3, 9, 0, 0, 4, 0, 0],
        [2, 4, 0, 0, 3, 0, 7, 0, 9],
    ];

    /*[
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

    /*    [0, 0, 5, 4, 0, 0, 0, 0, 0],
            [0, 3, 0, 0, 0, 5, 0, 7, 6],
            [0, 0, 0, 0, 0, 0, 0, 2, 0],
            [7, 0, 0, 8, 0, 0, 0, 6, 1],
            [0, 0, 0, 0, 0, 6, 2, 0, 0],
            [0, 1, 0, 0, 0, 0, 4, 0, 0],
            [0, 7, 0, 0, 0, 4, 0, 5, 3],
            [0, 0, 0, 0, 0, 0, 1, 0, 0],
            [8, 0, 0, 0, 9, 0, 0, 0, 0]*/

    /*    [3, 7, 0, 0, 6, 2, 0, 0, 0],
            [0, 2, 9, 1, 0, 0, 7, 0 ,0],
            [5, 0, 1, 0, 0, 0, 9, 2, 8],
            [8, 0, 0, 4, 9, 6, 1, 0, 7],
            [0, 4, 0, 0, 1, 0, 0, 9, 6],
            [1, 0, 6, 7, 5, 3, 0, 0, 4],
            [9, 8, 4, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 3, 0],
            [6, 1, 0, 0, 2, 0, 5, 4, 0]*/

    /*[
            [3, 0, 4, 0],
            [0, 1, 0, 2],
            [0, 4, 0, 3],
            [2, 0, 1, 0]
    ]*/

    /*[
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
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

    for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid.length; c++) {
            if (grid[r][c] === 0)
                grid[r][c] = new Tile(r, c, null, "", true, grid.length);
            else grid[r][c] = new Tile(r, c, grid[r][c], "", false, grid.length);
        }
    }
} else if (gameCreationMode == "Continue Game"){
    // Reading from file is done "../helpers.readFileToBoard.js" 
    let fileData = fs.readFileSync("savedGame.dat")
    console.log(rows)
    //let grid = new Array(amountOfTilesBeforeFirstBRInFile)
    // for (let i = 0; i < amountOfTilesBeforeFirstBRInFile; i++){
    //     grid[i] = new Array(amountOfTilesBeforeFirstBRInFile)
    // }
    // console.log(fileData[0])
}
function displayBoard() {
	const board = new Board(grid);
	board.generateRelatedTiles();
	let gridWrapper = document.getElementById("grid-wrapper");
	for (let i = 0; i < grid.length; i++) {
		for (let j = 0; j < grid.length; j++) {
			if (board.getBoard()[i][j].getValue() === null)
				gridWrapper.insertAdjacentHTML(
					"beforeend",
					`<input value="" type="text"/>`
				);
			else {
				gridWrapper.insertAdjacentHTML(
					"beforeend",
					`<span>${board.getBoard()[i][j].getValue()}</span>`
				);
			}
		}
		gridWrapper.insertAdjacentHTML("beforeend", `<br/>`);
	}
	console.log(board.initialBoardValidation().toString());
	let btn = document.getElementById("solveForMe");
	btn.addEventListener("click", () => {
		/*Before merging with nakedCandidates branch:
		//board.bruteforce()
		board.fillOneOptionTiles();
		// let tileUnderInvestigation =  board.board[3][4]
		// console.log("HEREQQ: tile.r,c" + tileUnderInvestigation.getRow() + "," + tileUnderInvestigation.getColumn() + "\nCandidate list: " + tileUnderInvestigation.getCandidateList())

		// Running it the second time doesn't make a difference, but it might on a different board and when not checking everything twice?
		while (board.nakedCandidates()) {}
		console.log("Done with strategy 2: nakedCandidates.");
		displayBoard();*/

		// From nakedCandidates branch
		// board.bruteforce()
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

	});
}

function initSaveGameBtn(){
	let saveGameBtn = document.getElementById("saveGame")
	saveGameBtn.addEventListener("click", ()=>{
			let board = new Board(grid)
            let div = document.getElementById("grid-wrapper").childNodes;
            for(let i = 0; i < div.length; i++){
                if (div[i].nodeName == "INPUT"){
                    let column = i % (board.board.length + 1)
                    let row = Math.floor(i / (board.board.length + 1))
                    board.board[row][column].setUserValue(parseInt(div[i].value))
                }
            }
			const file = "savedGame.dat"
			let fileData = ""
			for (let r = 0; r < board.board.length; r++){
				for (let c = 0; c < board.board.length; c++){
					fileData += JSON.stringify( board.board[r][c], function( key, value) {
						if(key == 'relatedTiles') { return 0;}
						else {return value;}
					})
					fileData += "\n"
				}
			}
			fs.writeFile(file, fileData, function(err) {
					if (err) throw err;
			})
	})
}

initSaveGameBtn()
displayBoard();
