const { writeBoardToFile } = require("./helpers/writeToFile")


class UI{
	constructor(board){
		this.board = board
	}
	initBoard() {
		const board = this.board
		const  gridWrapper = document.getElementById("grid-wrapper");
		for (let i = 0; i < board.board.length; i++) {
			const rowWrapper = document.createElement("div")
			rowWrapper.setAttribute("class", "row-wrapper")
			for (let j = 0; j < board.board.length; j++) {
				console.log(this.getPositionClass(i, j))
				const tile = board.getBoard()[i][j]
				if (tile.getIsTextfield()){
					rowWrapper.insertAdjacentHTML(
						"beforeend",
						`<input type="text" id="${i},${j}" class="grid-element ${this.getPositionClass(i, j)}"/>`
						);
					}
					else{
						rowWrapper.insertAdjacentHTML(
							"beforeend",
							`<div  id="${i},${j}" class="grid-element ${this.getPositionClass(i, j)}"></div>`
							);
						}
						console.log(rowWrapper)
					gridWrapper.insertAdjacentElement("beforeend",rowWrapper)
			}
		}
	}
	getPositionClass(i, j){
		const size = this.board.board.length
		const root = Math.sqrt(size)
		let str = ""
		console.log((i+1)% root === 0)
		if ((i+1) % root === 0 && i+1 !== size) 
			str=str + " row-border"
		if ((j+1) % root === 0 && j+1 !== size) 
			str=str + " column-border"
		return str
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
		this.displaySolutionBoard(board.solutions[0], "solution")
	}

	displaySolutionBoard(boardGame){
		const board = boardGame

		for (let i = 0; i < board.board.length; i++) {
			for (let j = 0; j < board.board.length; j++) {
				const node = document.getElementById(`${i},${j}`)
				const element  = document.createElement('span')
				element.setAttribute("class", "grid-element")
				element.innerText = board.board[i][j].getValue()
				node.replaceWith(element)
			}
		}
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
		this.displayBoardElements(this.board, "game")
		this.saveGameHandler()
	}
}

exports.UI = UI;
