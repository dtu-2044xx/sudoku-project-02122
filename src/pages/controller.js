const { Tile } = require("../Tile");
const { Board } = require("../Board");
const { readFileToBoardContinue } = require("../helpers/readFileToBoardContinue.js");

const board = new Board();
let gameCreationMode = sessionStorage.getItem("GameCreationMode")
if (gameCreationMode == "New Game")
	board.generateBoard(sessionStorage.getItem('difficulty'));
else if (gameCreationMode == "Continue Game")
	board.setBoard(readFileToBoardContinue())


switch (gameCreationMode) {
    case "New Game":
        board.generateBoard(sessionStorage.getItem('difficulty'));
        break;
    case "Continue Game":
        board.setBoard(readFileToBoardContinue())
        break;
    default: 
    throw new Error("Error while loading page :/")
}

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
        board.bruteforce(true)
		console.log(board)
		displayBoard()
	});
}

displayBoard()