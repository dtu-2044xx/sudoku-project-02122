const { writeBoardToFile } = require("./helpers/writeToFile")
const { gridInputField, gridTextField } = require("./UI-components/UIComponents")

class UI{
	constructor(board){
		this.board = board
		this.isNoteInput = false
		this.isEraseInput = false
	}
	initBoard() {
		const board = this.board
		const  gridWrapper = document.getElementById("grid-wrapper");
		for (let i = 0; i < board.board.length; i++) {
			const rowWrapper = document.createElement("div")
			rowWrapper.setAttribute("class", "row-wrapper")
			for (let j = 0; j < board.board.length; j++) {
				const tile = board.getBoard()[i][j]
				if (tile.getIsTextfield())
					rowWrapper.insertAdjacentElement("beforeend", gridInputField({
						placeholder:"",
						id:`${i},${j}`, 
						className: `grid-element ${this.getPositionClass(i, j)} input-element`,
						cols:"1",
						rows:"1"
						// onChange: ()=>this.notesInputHandler()
					}))
					else
					rowWrapper.insertAdjacentElement(
						"beforeend",
						gridTextField({
							id:`${i},${j}`,
							className: `grid-element ${this.getPositionClass(i, j)}`
						})
					);
				gridWrapper.insertAdjacentElement("beforeend",rowWrapper)
			}
		}
	}
	getPositionClass(i, j){
		const size = this.board.board.length
		const root = Math.sqrt(size)
		let str = ""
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
		this.board.solve()
		this.displaySolutionBoard(this.board.solutions[0], "solution")
		document.getElementById("random-hint-button").setAttribute("disabled", "true")
        document.getElementById("validate-solution-button").setAttribute("disabled", "true")
	}

	displaySolutionBoard(boardGame){
		const board = boardGame
		for (let i = 0; i < board.length; i++) {
			for (let j = 0; j < board.length; j++) {
				const node = document.getElementById(`${i},${j}`)
				if (node.nodeName === "TEXTAREA"){
					node.value = parseInt(board[i][j])
					node.setAttribute("disabled", "true")
				}
			}
		}
	}
	saveGameHandler(){
		const board = this.board
		let saveGameBtn = document.getElementById("saveGame")
		saveGameBtn.addEventListener("click", ()=>{
			let div = document.getElementById("grid-wrapper").childNodes;
			for(let i = 0; i < div.length; i++){
				if (div[i].nodeName == "TEXTAREA"){
					let column = i % (board.board.length + 1)
					let row = Math.floor(i / (board.board.length + 1))
					board.board[row][column].setUserValue(parseInt(div[i].value))
				}
			}
			writeBoardToFile(board)
		})
	}
	userInputHandler() {	
		const _this = this
		let size = this.board.board.length
		for (let i = 0; i < size; i++) {
			for (let j = 0; j < size; j++){
				const node = this.getTileHTML(i, j)
				node.addEventListener("input", function(e) {
					if (_this.isNoteInput) {
						const targetValue = parseInt(e.target.value)
						_this.notesInputHandler(node, targetValue, size)
						if (targetValue != 0 && !_this.board.board[i][j].candidates.includes(targetValue)) {
							_this.board.board[i][j].candidates.push(targetValue)
							_this.board.board[i][j].candidates.sort(function(a, b) {return a - b})
						}
					} else{
						let value = parseInt(this.value)
						if (isNaN(value))
							this.value = ""
						else if (!(value > 0 && value < size + 1)) {
							this.value = value.toString().substring(0,value.toString().length - 1)
							this.setAttribute("placeholder", ``)
							_this.board.board[i][j].setCandidateList([])
						}
					}
					let newValue = parseInt(this.value)

					let tile = _this.board.board[i][j]
					if (isNaN(newValue)) {
						tile.setValue(null)
						tile.setIsTextfield(true)
					} else {
						tile.setValue(newValue)
						tile.setCandidateList([])
						tile.removeCandidateFromRelatedTiles(newValue)
						_this.syncCandidateLists()
						tile.setIsTextfield(false)
					}
					// let newValue = parseInt(this.value)
					// let row = this.id.substring(0,this.id.indexOf(","))
					// let column = this.id.substring(this.id.indexOf(",") + 1, this.id.substring.length + 1)
					// console.log("r,c: " + row + "," + column)
					// let tile = _this.board.board[row][column]
					// if (isNaN(newValue)) {
					// 	tile.setValue(null)
					// 	_this.board.assignCandidateLists()
					// 	tile.setIsTextfield(true)
					// } else {
					// 	tile.setValue(newValue)
					// 	tile.setCandidateList([])
					// 	tile.removeCandidateFromRelatedTiles(newValue)
					// 	tile.setIsTextfield(false)
					// }
					// console.log(_this.board.boardValueToArray())
				})
			}
		}
	}
	getTileHTML(row, column) {
		return document.getElementById("" + row + "," + column)
	}
	initRandomHintButton() {
		// it should give a hint that fits the user's solution. Not the first, random solution
		const board = this.board
		let _this = this
		document.getElementById("random-hint-button").addEventListener("click", function() {
			if (_this.board.solutions.length === 0) _this.board.bruteforce()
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
					_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).value = _this.board.solutions[0][inputTiles[index].getRow()][inputTiles[index].getColumn()]
					inputTiles[index].setIsTextfield(false)
					_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).disabled = true
					
					break
				} else {
					inputTiles.splice(index, 1)
				}
			}
		})
	}
	notesInputHandler(node, userInput, size){
		const value = node.getAttribute("placeholder")
		if (value.length < size*2 -1 && !isNaN(parseInt(userInput)))
			node.setAttribute("placeholder", `${value.trim()} ${userInput}`)
		node.value=""
	}
	initHintButtonTemporary() {
		let _this = this
		document.getElementById("hintButtonTemporary").addEventListener("click", function() {
			let result = _this.board.solve(true)
			document.getElementById("hintTextTemporary").innerHTML = result
		})
	}
	initValidateSolutionButton() {
		let _this = this
		let inputTiles = this.board.getInputTiles()
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (_this.board.solutions.length === 0) _this.board.bruteforce()
			let isDone = true
			for (let i = 0; i < inputTiles.length; i++){
				let tile =  _this.getTileHTML(inputTiles[i].getRow(), inputTiles[i].getColumn())
				if (tile.value == _this.board.solutions[0][inputTiles[i].getRow()][inputTiles[i].getColumn()]) {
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
	noteSwtichButtonHandler(){
		const notesButton = document.getElementById("notes-btn")
		notesButton.addEventListener("click", (e)=>{
			this.isNoteInput = !this.isNoteInput
			notesButton.setAttribute("class", this.isNoteInput ? "notes-button checked": "notes-button")
		})

	}
	eraseButtonToggleHandler(){
		const node = document.getElementById("erase-btn")
		node.addEventListener("click", ()=>{
			this.isEraseInput = !this.isEraseInput
			// this.isNoteInput = false

			node.setAttribute("class", this.isEraseInput ? "notes-button checked": "notes-button")
		})

	}
	eraseFieldHandler(){
		const _this= this
		const board = this.board.board
		for (let i = 0; i < board.length; i++) {
			for (let j = 0; j < board.length; j++) {
				const node = document.getElementById(`${i},${j}`)
				node.addEventListener("click", ()=>{
					if(_this.isEraseInput){
						node.setAttribute("placeholder", "")
						_this.board.board[i][j].setCandidateList([])
						node.value=""
					}
				})
			}
		}
	}
	initAssignCandidatesButton() {
		let _this = this
		document.getElementById("assign-candidate-lists-button").addEventListener("click", function() {
			_this.board.assignCandidateLists()
			_this.syncCandidateLists()
		})
	}
	syncCandidateLists() {
		let inputTiles = this.board.getInputTiles()
			for (let i = 0; i < inputTiles.length; i++){
				let string = ""
				let candidateList = inputTiles[i].getCandidateList()
				if (candidateList[0] != undefined)
					string += candidateList[0]
				for (let j = 1; j < candidateList.length; j++)
					string += " " + candidateList[j]
				this.getTileHTML(inputTiles[i].getRow(), inputTiles[i].getColumn()).setAttribute("placeholder", string)
			}
	}
	display(){
		this.initBoard()
		this.displayBoardElements(this.board, "game")
		this.saveGameHandler()
		this.initRandomHintButton()
		this.userInputHandler()
		this.initValidateSolutionButton()
		this.noteSwtichButtonHandler()
		this.eraseButtonToggleHandler()
		this.eraseFieldHandler()
		this.initAssignCandidatesButton()
		this.initHintButtonTemporary()
	}
}

exports.UI = UI;
