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
						`<input min="1" max=${board.board.length} type="number" id="${i},${j}" class="grid-element ${this.getPositionClass(i, j)}"/>`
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
			let shouldContinue = false
			for (let i = 2; i <= board.board.length / 2; i++) {
				if (board.nakedCandidates(i)) {
					shouldContinue = true
					break
				}
			}
			if (shouldContinue)
				continue
			if (board.xWing())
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
	initTileHTML() {
		let size = this.board.board.length
		for (let i = 0; i < size; i++) {
			for (let j = 0; j < size; j++){
				this.getTileHTML(i, j).addEventListener("input", function() {
					let value = parseInt(this.value)
					if (isNaN(value))
						this.value = ""
					else if (!(value > 0 && value < size + 1))
						this.value = value.toString().substring(0,value.toString().length - 1)
				})
			}
		}
	}
	getTileHTML(row, column) {
		return document.getElementById("" + row + "," + column)
	}
	initRandomHintButton() {
		// Make this function not use bruteforce and access the solution instead
		const board = this.board
		let _this = this
		document.getElementById("random-hint-button").addEventListener("click", function() {
			board.bruteforce() // if the solution is saved when the game is generated or when it is imported and the solutions is saved, this is unneccessary
			let inputTiles = board.getInputTiles()
			while(true){
				let index = Math.floor(Math.random() * inputTiles.length)
				if (inputTiles.length === 0 || _this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).value == "") {
					if (inputTiles.length === 0) {
						inputTiles = board.getInputTiles()
						if (inputTiles.length === 0)
							break
						index = Math.floor(Math.random() * inputTiles.length)
					}
					_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).value = inputTiles[index].value //should use the solution instead
					inputTiles[index].setIsTextfield(false)
					_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).disabled = true
					
					break
				} else {
					inputTiles.splice(index, 1)
				}
			}
		})
	}
	initValidateSolutionButton() {
		// Make this function not use bruteforce and access the solution instead
		let _this = this
		let inputTiles = this.board.getInputTiles()
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			this.board.bruteforce()
			let isDone = true
			for (let i = 0; i < inputTiles.length; i++){
				let tile =  _this.getTileHTML(inputTiles[i].getRow(), inputTiles[i].getColumn())
				if (inputTiles[i].value == tile.value) {
					inputTiles[i].setIsTextfield(false)
					tile.disabled = true
				}
				else {
					isDone = false
				}
			}
			if (isDone)
				alert("Congratulations!")
		})
	}
	display(){
		this.initBoard()
		this.displayBoardElements(this.board, "game")
		this.saveGameHandler()
		this.initRandomHintButton()
		this.initTileHTML()
		this.initValidateSolutionButton()
	}
}

exports.UI = UI;
