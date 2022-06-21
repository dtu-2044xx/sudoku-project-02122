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
		this.textBox = document.getElementById("hint-textbox")
		this.missingCandidatesMessage = 'Please assign the candidates first. This can be done manually or by pressing the button "Assign Candidates".'
		this.noSolutionsFoundMessage = "I didn't find any solutions for the current board"
		this.previousValidBoard = this.board.copyBoard()
		this.onlyOneSolution = null
		if (this.board.solutions.length === 0 && this.board.board.length <= 9) {
			this.previousValidBoard.assignCandidateLists()
			this.previousValidBoard.solve(2)
			if (this.previousValidBoard.solutions === 0) {
				this.textBox.innerHTML = "This board doesn't have a solution."
			}
			else if (this.previousValidBoard.solutions.length === 1) {
				this.onlyOneSolution = true
				this.board.solutions = this.previousValidBoard.solutions
				this.previousValidBoard = this.board.copyBoard()
			}
			else {
				this.onlyOneSolution = false
				this.previousValidBoard = null
			}
		}
		else if (this.board.solutions.length === 1)
			this.onlyOneSolution = true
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
					d.innerText= getTileRowName(i)
					rowWrapper.insertAdjacentElement("beforeend", d)
				}
				else if (i<0){
					const d = gridTextField({className:`tile-indicator tile-indicator-row`})
					d.innerText= getTileColumnName(j)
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
		this.board.assignUnassignedCandidateLists()
		this.board.solve()
		if (this.board.solutions.length === 0) {
			this.textBox.innerHTML = this.noSolutionsFoundMessage + "."
		} else {
			this.boardSolved = true
			this.displaySolutionBoard(this.board.solutions[0], "solution")
			this.setUIToDisabled(true)
			this.textBox.innerHTML = "Board solved."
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
		let _this = this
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
				_this.displayFeedback("Game saved succesfully.", "success")
			}catch(err){
				_this.displayFeedback("Error while saving game :/", "danger")
			}
		})
	}
	getTileFromHTML(tileHTML) {
		let index = tileHTML.id.indexOf(",")
		let row = tileHTML.id.substring(0, index)
		let column = tileHTML.id.substring(index + 1, tileHTML.id.length)
		return this.board.board[row][column]
	}
	setValue(t, value) {
		let tile
		let tileHTML
		if (t.boardSize !== undefined) {
			tile = t
			tileHTML = this.getTileHTML(t)
		} else {
			tile = this.getTileFromHTML(t)
			tileHTML = t
		}
		if (value == "" || value == null) {
			tileHTML.value = ""
			tile.setValue(null)
			tile.setIsTextfield(true)
			tile.setUserValue(null)
		} else {
			value = parseInt(value)
			tileHTML.value = value
			tile.setValue(value)
			tile.setIsTextfield(false)
			tile.setUserValue(value)
		}
	}
	userInputHandler() {	
		const _this = this
		let size = this.board.board.length
		for (let i = 0; i < size; i++) {
			for (let j = 0; j < size; j++){
				const node = this.getTileHTML(i, j)
				let tile = _this.board.board[i][j]
				node.addEventListener("beforeinput", function() {
					node.classList.remove("invalid-input")
					node.classList.remove("invalid-lists")
					if (_this.isNoteInput || size < 10) {
						_this.previousValue = this.value
						_this.setValue(tile, "")
					}
				})
				node.addEventListener("input", function(e) {
					if (_this.isNoteInput) {
						_this.notesInputHandler(tile, parseInt(e.target.value))	
					} else {
						if (this.value == "")
							_this.setValue(tile, "")
						let value = parseInt(this.value)
						if (isNaN(value) || value === 0) {
							_this.setValue(tile, _this.previousValue)
						} else {
							if (value == _this.previousValue) {
								_this.setValue(tile, "")
								return
							}
							if (value < 0) value *= -1
							if (value > size) value = value.toString().substring(0,value.toString().length - 1)
							_this.setValue(tile, value)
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
	getTileHTML(arg1, arg2) {
		if (arg2 === undefined)
			return document.getElementById("" + arg1.getRow() + "," + arg1.getColumn())
		return document.getElementById("" + arg1 + "," + arg2)
	}
	isBoardValid() {
		// Returns true if the board is valid and false if it's not.
		// If it's valid, also sets the board's solution to the found one.
		// If it's invalid, makes the text box to say so.
		let newBoard = this.board.copyBoard()
		newBoard.assignUnassignedCandidateLists()
		newBoard.solve()
		this.board.solutions = newBoard.solutions
		if (this.board.solutions.length === 0) {
			this.textBox.innerHTML = this.noSolutionsFoundMessage + "."
			return false
		}
		return true
	}
	initRandomHintButton() {
		const board = this.board
		let _this = this
		document.getElementById("random-hint-button").addEventListener("click", function() {
			if (!_this.isBoardValid())
				return
			let inputTiles = board.getInputTiles()
			while(true){
				let index = Math.floor(Math.random() * inputTiles.length)
				if (inputTiles.length === 0 || _this.getTileHTML(inputTiles[index]).value == "") {
					if (inputTiles.length === 0) {
						inputTiles = board.getInputTiles()
						if (inputTiles.length === 0)
							break
						index = Math.floor(Math.random() * inputTiles.length)
					}
					try {
						let value = _this.board.solutions[0][inputTiles[index].getRow()][inputTiles[index].getColumn()]
						_this.setValue(inputTiles[index], value)
						inputTiles[index].setUserValue(null)
						inputTiles[index].removeCandidateFromRelatedTiles(value)
						inputTiles[index].setCandidateList([])
						_this.syncCandidateLists()
						_this.getTileHTML(inputTiles[index]).disabled = true
						_this.textBox.innerHTML = "I've written " + value + " in tile " + getTileRowName(inputTiles[index]) + getTileColumnName(inputTiles[index])
					} catch (e) {
						_this.textBox.innerHTML = _this.missingCandidatesMessage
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
		let node = this.getTileHTML(tile)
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
				_this.textBox.innerHTML = _this.missingCandidatesMessage
				return
			} else if (!_this.isBoardValid())
				return
			_this.textBox.innerHTML = _this.board.getHint() 
		})
	}
	initValidateSolutionButton() {
		let _this = this
		let inputTiles = this.board.getInputTiles()
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (!_this.isBoardValid())
				return
			_this.previousValidBoard = _this.board.copyBoard()
			let amountOfTilesDisabled = 0
			_this.textBox.innerHTML = "The board is correct so far. Tile "
			for (let i = 0; i < inputTiles.length; i++){
				let tile =  _this.getTileHTML(inputTiles[i])
				if (tile.value == _this.board.solutions[0][inputTiles[i].getRow()][inputTiles[i].getColumn()]) {
					inputTiles[i].setIsTextfield(false)
					if (!tile.disabled) {
						_this.textBox.innerHTML += getTileRowName(inputTiles[i]) + getTileColumnName(inputTiles[i]) + " "
						amountOfTilesDisabled++
						tile.disabled = true
					}
					inputTiles.splice(i, 1)
				}
			}
			if (amountOfTilesDisabled < inputTiles.length) {
				if (amountOfTilesDisabled === 0) {
					_this.textBox.innerHTML = "You haven't written anything new in the input fields."
					return
				}
				else if (amountOfTilesDisabled === 1)
					_this.textBox.innerHTML += " has "
				else
					_this.textBox.innerHTML += " have "
				_this.textBox.innerHTML += "been disabled."
			}
			else if (amountOfTilesDisabled === amountOfTilesDisabled) {
				_this.boardSolved = true
				_this.textBox.innerHTML = "The sudoku is solved. Congratulations!"
			}

		})
	}
	validateBoardHandler() {
		const _this = this
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (!_this.board.solutions.length) _this.displayFeedback("Board has no solutions :/", "danger")
			const invalidUserInputs = _this.board.getInvalidUserInputs()
			const invalidUserLists = _this.board.validateCandiateLists()
			if(!invalidUserInputs.length && !invalidUserLists.length) {
				_this.displayFeedback("Board is valid :)", "success")
			}
			else {
				if (invalidUserInputs) _this.markInvalidUserInput(invalidUserInputs)
				if (invalidUserLists) _this.markInvalidUserLists(invalidUserLists)
			}
		})
	}
	markInvalidUserInput(invalidUserInputs){
		invalidUserInputs.map(input=>{
			const inputField = document.getElementById(`${input.getRow()},${input.getColumn()}`)
			inputField.classList.add("invalid-input")
		})
	}
	markInvalidUserLists(invalidUserLists) {
		invalidUserLists.map(input=>{
			const inputField = document.getElementById(`${input.getRow()},${input.getColumn()}`)
			inputField.classList.add("invalid-lists")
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
	initSaveAndReturnToValidBoardButton() {
		let _this = this
		document.getElementById("save-as-known-valid-board").addEventListener("click", function() {
			if (_this.isBoardValid()) {
				_this.previousValidBoard = _this.board.copyBoard()
				_this.textBox.innerHTML = 'Current board can now be returned to by pressing "Back To Valid Board".'
			} else
				_this.textBox.innerHTML = _this.noSolutionsFoundMessage + " so the board was not saved."
		})
		document.getElementById("return-to-known-valid-board").addEventListener("click", function() {
			if (_this.previousValidBoard === null) {
				_this.textBox.innerHTML = "I don't know the last valid board as the board you started with was invalid."
				return
			}
			for (let r = 0; r < _this.board.board.length; r++) {
				for (let c = 0; c < _this.board.board.length; c++) {
					let tile = _this.board.board[r][c]
					let validTile = _this.previousValidBoard.board[r][c]
					let userValue = validTile.getUserValue()
					_this.setValue(tile, validTile.getValue())
					tile.setUserValue(userValue)
					let candidateList = []
					for (let i = 0; i < validTile.getCandidateList().length; i++) {
						candidateList.push(validTile.getCandidateList()[i])
					}
					tile.setCandidateList(candidateList)
				}
			}
			_this.syncCandidateLists()
			_this.textBox.innerHTML = "Returned to lastly known, valid board."
		})
	}
	noteSwtichButtonHandler(){
		const notesButton = document.getElementById("notes-btn")
		notesButton.addEventListener("click", (e)=>{
			this.isNoteInput = !this.isNoteInput
			notesButton.setAttribute("class", this.isNoteInput ? "btn btn-outline-primary": "btn btn-outline-secondary")
		})

	}
	eraseButtonToggleHandler(){
		const node = document.getElementById("erase-btn")
		node.addEventListener("click", ()=>{
			this.isEraseInput = !this.isEraseInput
			node.setAttribute("class", this.isEraseInput ? "btn btn-outline-primary": "btn btn-outline-secondary")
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
						_this.setValue(node, "")
						node.setAttribute("placeholder", "")
						_this.board.board[i][j].setCandidateList([])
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
			_this.textBox.innerHTML = "Candidate lists have been assigned for all input tiles."
		})
	}
	syncCandidateLists() {
		let inputTiles = this.board.getInputTiles()
		for (let i = 0; i < inputTiles.length; i++){
			let string = inputTiles[i].getCandidateList().toString().replaceAll(",", " ")
			this.getTileHTML(inputTiles[i]).setAttribute("placeholder", string)
		}
	}
	setUIToDisabled(boolean) {
		if (this.boardSolved && !boolean) return
		for (let i = 0; i < this.board.board.length; i++) {
			for (let j = 0; j < this.board.board.length; j++)
				this.getTileHTML(i, j).disabled = boolean
		}
		let buttons = document.getElementsByClassName("btn-primary")
		for (let i = 0; i < buttons.length; i++)
			buttons[i].disabled = boolean
		buttons = document.getElementsByClassName("btn-outline-secondary")
		for (let i = 0; i < buttons.length; i++)
			buttons[i].disabled = boolean
		document.getElementById("home-button").disabled = false
	}
	fadeOutLoadingScreen() {
		var loadingScreen = document.getElementById("loading-screen")
		var fadeEffect = setInterval(function() {
		if (!loadingScreen.style.opacity) loadingScreen.style.opacity = 1
		if (loadingScreen.style.opacity > 0) loadingScreen.style.opacity -= 0.1
		else {clearInterval(fadeEffect); loadingScreen.remove()}
		}, 50)
	}
	displayFeedback(feedbackText, type){
		const feedbackElement = feedbackBanner(feedbackText, type)
		const node = document.getElementById("alert-wrapper")
		if(node.firstElementChild) node.replaceChild(feedbackElement, node.firstElementChild)
		if (!node.firstElementChild) node.appendChild(feedbackElement)
		setTimeout(()=> node.removeChild(feedbackElement), 4000)	
	}
	homeButtonHandler(){
		document.getElementById("home-button").addEventListener("click", function() {
			sessionStorage.clear()
			window.location.replace("../start-page/index.html")
		})
	}
	initClear() {
		let _this = this
		document.getElementById("clear").addEventListener("click", function() {
			let inputTiles = document.getElementsByClassName("input-element")
			for (let i = 0; i < inputTiles.length; i++) {
				_this.setValue(inputTiles[i])
				inputTiles[i].disabled = false
				_this.getTileFromHTML(inputTiles[i]).setCandidateList([])
			}
			_this.syncCandidateLists()
			_this.textBox.innerHTML = "Cleared input tiles."
		})
	}
	display(){
		this.homeButtonHandler()
		this.initBoard()
		this.displayBoardElements(this.board, "game")
		this.saveGameHandler()
		this.initRandomHintButton()
		this.userInputHandler()
		if (this.onlyOneSolution)
			this.validateBoardHandler()
		else
			this.initValidateSolutionButton()
		this.noteSwtichButtonHandler()
		this.eraseButtonToggleHandler()
		this.eraseFieldHandler()
		this.handleTimer()
		this.pauseButtonHandler()
		this.initAssignCandidatesButton()
		this.initHintController()
		this.initSaveAndReturnToValidBoardButton()
		this.initClear()
	}
}

exports.UI = UI;
