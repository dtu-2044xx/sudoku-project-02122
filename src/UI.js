const { writeBoardToFile , writeTimeToFile} = require("./helpers/writeToFile")
const { gridInputField, gridTextField, feedbackBanner } = require("./UI-components/UIComponents")
const { getTileColumnName, getTileRowName} = require("./helpers/rowAndColumnNames")
class UI{
	constructor(board, constinueTime){
		this.board = board
		this.isNoteInput = false
		this.isEraseInput = false
		this.timerInterval =  parseInt(constinueTime) || 0
		this.pausedTimer = false
		this.previousValue = null
		this.boardSolved = false
		this.missingCandidatesMessage = 'Please assign the candidates first. This can be done manually or by pressing the button "Assign Candidates".'
	}
	initBoard() {
		const board = this.board
		const boardSize = this.board.board.length
		const  gridWrapper = document.getElementById("grid-wrapper");
		const rowContainer = document.createElement("div")
		rowContainer.setAttribute("class", "row-container")
		for (let i = -1; i < board.board.length; i++) {
			const rowWrapper = document.createElement("div")
			rowWrapper.setAttribute("class", "row-wrapper")
			for (let j = -1; j < board.board.length; j++) {
				if (j<0 && i<0) {rowWrapper.insertAdjacentElement("beforeend",  gridTextField({className:`tile-indicator` }))
			continue
			}
				if (j<0 ){
					const d = gridTextField({className:`tile-indicator tile-indicator-col`})
					d.innerText= getTileColumnName(i, boardSize)
					rowWrapper.insertAdjacentElement("beforeend", d)
				}
				else if (i<0){
					const d = gridTextField({className:`tile-indicator tile-indicator-row`})
					d.innerText= getTileRowName(j, boardSize-1)
					rowWrapper.insertAdjacentElement("beforeend", d)
				}
				else{
					const tile = board.getBoard()[i][j]
					if (tile.getIsTextfield() || tile.getUserValue())
						rowWrapper.insertAdjacentElement("beforeend", gridInputField({
							placeholder:"",
							id:`${i},${j}`, 
							className: `grid-element ${this.getPositionClass(i, j)} input-element`,
							cols:"1",
							rows:"1",
							placeholder: this.getCandidateListToString(tile.getCandidateList())
						}))
						else
						rowWrapper.insertAdjacentElement(
							"beforeend",
							gridTextField({
								id:`${i},${j}`,
								className: `grid-element ${this.getPositionClass(i, j)}`
							})
						);
				}
				rowContainer.insertAdjacentElement("beforeend",rowWrapper)

				}
		}
		gridWrapper.insertAdjacentElement("beforeend", rowContainer)
	}
	getCandidateListToString(arr){
		return arr.join(" ")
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
		if (!this.candidateListsAreAssigned()) {
			console.log("Assigning candidate lists before solving.")
			this.board.assignCandidateLists()
		}
		this.board.solve()
		if (this.board.solutions.length === 0) {
			document.getElementById("hint-textbox").innerHTML = "I didn't find any solutions for the current board."
		} else {
			this.boardSolved = true
			this.displaySolutionBoard(this.board.solutions[0], "solution")
			this.setUIToDisabled(true)
		}	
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
			try{
				writeBoardToFile(board)
				writeTimeToFile(this.timerInterval)
				this.displayFeedback("Game saved successfully", "success")				
			}catch(err){
				this.displayFeedback("Error while saving game :/", "danger")
			}
		})
	}
	userInputHandler() {	
		const _this = this
		let size = this.board.board.length
		for (let i = 0; i < size; i++) {
			for (let j = 0; j < size; j++){
				const node = this.getTileHTML(i, j)
				let tile = _this.board.board[i][j]
				node.addEventListener("beforeinput", function() {
					if (_this.isNoteInput || size < 10) {
						this.previousValue = this.value
						this.value = ""
						tile.setValue(null)
						tile.setIsTextfield(true)
					}
				})
				node.addEventListener("input", function(e) {
					if (_this.isNoteInput) {
						_this.notesInputHandler(tile, parseInt(e.target.value))	
					} else {
						console.log(this.value)
						if (this.value == "")
							throw "How did you reach me?"
						let value = parseInt(this.value)
						if (isNaN(value) || value === 0) {
							this.value = this.previousValue
							tile.setValue(parseInt(this.previousValue))
							tile.setIsTextfield(false)
						} else {
							if (value == this.previousValue) {
								this.value = ""
								tile.setValue(null)
								tile.setIsTextfield(true)
								return
							}
							if (value < 0) value *= -1
							if (value > size) value = value.toString().substring(0,value.toString().length - 1)
							this.value = value
							tile.setValue(value)
							tile.setUserValue(value)
							tile.setIsTextfield(false)
							this.setAttribute("placeholder", "")
							tile.setCandidateList([])
							tile.removeCandidateFromRelatedTiles(value)
							_this.syncCandidateLists()
						}
					}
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
			if (_this.board.solutions.length === 0) _this.board.bruteforce(1)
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
					try {
						let value = _this.board.solutions[0][inputTiles[index].getRow()][inputTiles[index].getColumn()]
						_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).value = value
						inputTiles[index].setIsTextfield(false)
						inputTiles[index].removeCandidateFromRelatedTiles(value)
						inputTiles[index].setCandidateList([])
						_this.syncCandidateLists()
						_this.getTileHTML(inputTiles[index].getRow(), inputTiles[index].getColumn()).disabled = true
					} catch (e) {
						document.getElementById("hint-textbox").innerHTML = _this.missingCandidatesMessage
					}
						break
				} else {
					inputTiles.splice(index, 1)
				}
			}
		})
	}
	candidateListsAreAssigned() {
		let tiles = this.board.getInputTiles()
		for (let i = 0; i < tiles.length; i++) {
			if (tiles[i].getCandidateList().length === 0)
				return false
		}
		return true
	}
	notesInputHandler(tile, value){
		let node = this.getTileHTML(tile.getRow(), tile.getColumn())
		node.value = ""
		if (isNaN(value) || value === 0 || value > this.board.board.length) return
		if (tile.candidates.includes(value))
			tile.removeFromCandidateList(value)
		else {
			tile.candidates.push(value)
			tile.candidates.sort(function(a, b) {return a - b})
		}
		let string = tile.candidates.toString().replaceAll(",", " ")
		node.setAttribute("placeholder", string)
	}
	initHintController() {
		let _this = this
		document.getElementById("nudge-btn").addEventListener("click", function() {
			if (!_this.candidateListsAreAssigned()) {
				document.getElementById("hint-textbox").innerHTML = _this.missingCandidatesMessage
				return
			}
			let result = ""
			let chooser = 0
			do {
				++chooser
				switch (chooser) {
					case 1:
						result = _this.board.singleCandidates(true)
						break
					case 2:
						result = _this.board.hiddenSingles(true)
						break
					case 3:
						for (let i = 2; i <= _this.board.board.length / 2; i++) {
							result = _this.board.nakedCandidates(i, true)
							if (result != "") break
						}
						break
					case 4:
						result = _this.board.pointingRemoval(true)
						break
					case 5:
						result = _this.board.boxLineReduction(true)
						break
					case 6:
						result = _this.board.xWing(true)
						break
					default:
						result = "No strategy could be used."
				}
			} while (result == "")
			document.getElementById("hint-textbox").innerHTML = result
		})
	}
	initValidateSolutionButton() {
		let _this = this
		let inputTiles = this.board.getInputTiles()
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (_this.board.solutions.length === 0) _this.board.bruteforce(1)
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
			if (isDone) {
				_this.boardSolved = true
				_this.displayFeedback("Board is valid, congratulations", "success")
			}else _this.displayFeedback("Board is not valid :/", "danger")

		})
	}
	handleTimer(){
		const _this = this
		setTimeout(step, 1000);
		function step() {
			_this.timerInterval += _this.pausedTimer || _this.boardSolved ? 0 : 1000;
			setTimeout(step, 1000); 
			const date = new Date(_this.timerInterval)
			let sec =  date.getSeconds()
			let mins =  date.getMinutes()
			let hours = date.getHours() - 1

			if (sec < 10) sec = `0${sec}`
			if (mins && mins < 10) mins = `0${mins}`
			if (hours && hours < 10) hours = `0${hours}`
			let timerString = `00:${sec}`
			if (mins || hours) timerString = `${mins}:${sec}`
			if (hours) timerString = `${hours}:${mins}:${sec}`
			const node = document.getElementById("timer")
			node.innerText = timerString
		}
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
					if(_this.isEraseInput) {
						node.setAttribute("placeholder", "")
						_this.board.board[i][j].setCandidateList([])
						node.value = ""
						_this.board.board[i][j].setValue(null)
						_this.board.board[i][j].setIsTextfield(true)
					}
				})
			}
		}
	}
	pauseButtonHandler(){
		document.getElementById("pause-play-btn").addEventListener("click", (e)=>{ 
			this.pausedTimer = !this.pausedTimer
			this.setUIToDisabled(this.pausedTimer)
			document.getElementById("grid-wrapper").setAttribute("class",  this.pausedTimer ? "grid-game paused" : "grid-game")
			e.target.setAttribute("class",  this.pausedTimer ? "fa-regular fa-circle-play pause-play-btn fa-2x": "fa-regular fa-circle-pause pause-play-btn fa-2x")
			const node = document.getElementsByTagName("textarea")
		})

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
	setUIToDisabled(boolean) {
		if (this.boardSolved && !boolean) return
		for (let i = 0; i < this.board.board.length; i++) {
			for (let j = 0; j < this.board.board.length; j++)
				this.getTileHTML(i, j).disabled = boolean
		}
		let buttons = document.getElementsByClassName("game-page-btn")
		for (let i = 0; i < buttons.length; i++)
			buttons[i].disabled = boolean
		buttons = document.getElementsByClassName("notes-button")
		for (let i = 0; i < buttons.length; i++)
			buttons[i].disabled = boolean
		document.getElementById("home-button").disabled = false
		document.getElementById("saveGame").disabled = false

	}
	displayFeedback(feedbackText, type){
		const node = document.getElementById("alert-wrapper")
		node.append(feedbackBanner(feedbackText, type))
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
		this.handleTimer()
		this.pauseButtonHandler()
		this.initAssignCandidatesButton()
		this.initHintController()
	}
}

exports.UI = UI;
