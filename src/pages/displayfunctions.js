const { writeBoardToFile } = require("../helpers/writeToFile")

function displayBoard(board) {
	let gridWrapper = document.getElementById("grid-wrapper");
	for (let i = 0; i < board.board.length; i++) {
		for (let j = 0; j < board.board.length; j++) {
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
		displayBoard(board)
	});

}

function saveGameHandler(board){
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
		writeBoardToFile(board)
	})
}

exports.saveGameHandler = saveGameHandler;
exports.displayBoard = displayBoard;
