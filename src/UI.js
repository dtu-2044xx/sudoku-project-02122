const { writeBoardToFile } = require("./helpers/writeToFile")

class UI{
	constructor(board){
		this.board = board
	}
	initBoard() {
		const board = this.board
		const  gridWrapper = document.getElementById("grid-wrapper");
		for (let i = 0; i < board.board.length; i++) {
			for (let j = 0; j < board.board.length; j++) {
				const tile = board.getBoard()[i][j]
				if (tile.getIsTextfield())
				gridWrapper.insertAdjacentHTML(
					"beforeend",
					`<input type="text" id="${i},${j}"/>`
					);
					else 
					gridWrapper.insertAdjacentHTML(
						"beforeend",
						`<span  id="${i},${j}"></span>`
						);
			}
			gridWrapper.insertAdjacentHTML("beforeend", `<br/>`);
		}
	}

	displayBoardElements() {
		const board = this.board
		for (let i = 0; i < board.board.length; i++) {
			for (let j = 0; j < board.board.length; j++) {
				const tile = board.getBoard()[i][j]
				const node = document.getElementById(`${i},${j}`)
				if (tile.getIsTextfield())	node.value = tile.getValue() || tile.getUserValue() || ""
				else node.innerText = tile.getValue()
			}
		}
		let btn = document.getElementById("solveForMe");
		btn.addEventListener("click", ()=> this.solveButtonHandler());
	}
	solveButtonHandler(){
		const board = this.board
		board.assignCandidateLists()
		while (true) {
			if (board.fillOneOptionTiles())
			continue
			if (board.nakedCandidatesPair())
			continue
			if (board.nakedCandidatesTriple())
			continue
			if (board.nakedCandidatesQuads())
			continue
			break
		}
		board.bruteforce()
		this.displaySolutionBoard(board.solutions)
	}
	displaySolutionBoard(){
		const solutions = this.board.solutions
		const  solutionsWrapper = document.getElementById("solutions-wrapper");
		solutions.forEach((solutionBoard, index) =>{
			const board = solutionBoard.board
			for (let i = 0; i < board.length; i++) {
				for (let j = 0; j < board.length; j++) {
						solutionsWrapper.insertAdjacentHTML(
							"beforeend",
							`<span  id="s(${index})${i},${j}">${board[i][j].getValue()}</span>`)
					}
					solutionsWrapper.insertAdjacentHTML("beforeend", `<br/>`);
				}
		})
	}
	saveGameHandler(){
		const board = this.board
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
	display(){
		this.initBoard()
		this.displayBoardElements()
		this.saveGameHandler()
	}
}

exports.UI = UI;
