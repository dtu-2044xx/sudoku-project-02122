const { Tile } = require("../../Tile");
const { Board } = require("../../Board");
const { readFileToBoardContinue } = require("../../helpers/readFileToBoardContinue.js");
const fs = require("fs")

function displayBoard() {
	let gridWrapper = document.getElementById("grid-wrapper");
	for (let i = 0; i < board.board.length; i++) {
		for (let j = 0; j < board.board.length; j++) {
            console.log(board.getBoard()[i][j])
            let value = board.getBoard()[i][j].getUserValue()
            if (value == null)
                value = ""
			if (board.getBoard()[i][j].getValue() === null)
				gridWrapper.insertAdjacentHTML(
					"beforeend",
					`<input value="${value}" type="text"/>`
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
		board.assignCandidateLists()
		while (board.fillOneOptionTiles() || board.nakedCandidatesPair() || board.nakedCandidatesTriple() || board.nakedCandidatesQuads()) {}
        board.bruteforce(true)
		console.log(board)
		displayBoard()
	});
}
function initSaveGameBtn(){
	let saveGameBtn = document.getElementById("saveGame")
	saveGameBtn.addEventListener("click", ()=>{
        let div = document.getElementById("grid-wrapper").childNodes;
        for(let i = 0; i < div.length; i++){
            if (div[i].nodeName == "INPUT"){
                let column = i % (board.board.length + 1)
                let row = Math.floor(i / (board.board.length + 1))
                board.board[row][column].setUserValue(parseInt(div[i].value))
            }
        }
        const file = "src/data/savedGame.dat"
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
        console.log(file)
        console.log(fileData)
        fs.writeFile(file, fileData, function(err) {
                if (err) throw err;
        })
	})
}

const board = new Board();
let gameCreationMode = sessionStorage.getItem("GameCreationMode")
if (gameCreationMode == "New Game")
	board.generateBoard(sessionStorage.getItem('difficulty'));
else if (gameCreationMode == "Continue Game") {
	board.setBoard(readFileToBoardContinue())
	board.generateRelatedTiles()
}

initSaveGameBtn()
displayBoard();
