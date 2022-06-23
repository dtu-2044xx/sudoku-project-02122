/*
This file describe the class UI.
It contains various methods that either manipulates the UI or calls on methods from board.
It acts as the program controller.
*/
const { writeBoardToFile , writeTimeToFile} = require("./helpers/writeToFile")
const { gridInputField, gridTextField, feedbackBanner } = require("./UI-components/UIComponents")
const { getTileColumnName, getTileRowName} = require("./helpers/rowAndColumnNames")

class UI{
	constructor(board, constinueTime, loadingError){
		this.board = board
		this.isNoteInput = false
		this.isEraseInput = false
		this.timerInterval = parseInt(constinueTime) || 0
		this.pausedTimer = false
		this.previousValue = null
		this.boardSolved = false
		this.loadingError = loadingError
		this.onlyOneSolution = null
		if (this.board.solutions.length === 0 && this.board.board.length <= 9) {
			let boardCopy = this.board.copyBoard()
			boardCopy.assignCandidateLists()
			boardCopy.solve(2)
			if (boardCopy.solutions.length === 0) {
				this.displayFeedback("This board doesn't have a solution.", "danger")
			}
			else if (boardCopy.solutions.length === 1) {
				this.onlyOneSolution = true
				this.board.solutions = boardCopy.solutions
				this.displayFeedback("This board only has one solution.", "warning")
			}
			else {
				this.onlyOneSolution = false
				this.displayFeedback("This board has multiple solutions.", "warning")
			}
		}
		else if (this.board.solutions.length === 1) {
			this.onlyOneSolution = true
			this.displayFeedback("This board only has one solution.", "warning")
		}
	}
	getTextBox() {
		return document.getElementById("hint-textbox")
	}
	getMissingCandidateListsMessage() {
		return 'Please assign the candidates first. This can be done manually or by pressing the button "Assign Candidates".'
	}
	getNoSolutionsFoundMessage() {
		return "Board not valid."
	}
	initBoard() {
		// Creates the board shown in the GUI
		// Written by Abulrahman
		const board = this.board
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
	getCandidateListToString(arr) {
		// Converts ann array of candidates to a string
		// Written by Abdulrahman
		return arr.join(" ")
	}
	getPositionClass(i, j) {
		// Input: Row and column number of a tile
		// Output: A string signaling where the tile should have a thick border
		// Written by Abdulrahman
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
		// Displays the numbers in the logical board on the GUI board
		// Written by Abdulrahman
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
	solveButtonHandler() {
		// The method the solve button calls upon. Solves the board and shows the first found solution, if possible.
		// Written by Abdulrahman, Peter and Mathias
		if (this.isBoardValid()) {
			this.boardSolved = true
			this.displaySolutionBoard(this.board.solutions[0], "solution")
			this.setUIToDisabled(true)
			this.displayFeedback("Board solved.", "success")
		} 
	}
	displaySolutionBoard(boardGame) {
		// Inserts the correct values on the blank tiles
		// Written by Abdulrahman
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
	saveGameHandler() {
		// The method the save game button calls. Tells the user if the game was succesfully saved or not.
		// Written by Abdulrahman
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
		// Input: a tile's HTML element
		// Output: the equivalent logical tile from board.board
		// Written by Peter
		let index = tileHTML.id.indexOf(",")
		let row = tileHTML.id.substring(0, index)
		let column = tileHTML.id.substring(index + 1, tileHTML.id.length)
		return this.board.board[row][column]
	}
	setValue(t, value) {
		// Input: a tile as either an HTML element or tile object. And an integer.
		// Sets the value for both the logical tile and GUI tile.
		// Written by Peter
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
		// Handles the user input, when the user tries to type something to a tile.
		// Written by Peter and Abdulrahman	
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
		// Input: either a tile object or a row and column number
		// Output: returns the HTML element that represents the desired tile
		// Written by Peter
		if (arg2 === undefined)
			return document.getElementById("" + arg1.getRow() + "," + arg1.getColumn())
		return document.getElementById("" + arg1 + "," + arg2)
	}
	isBoardValid() {
		// Returns true if the board is valid and false if it's not.
		// If it's valid, also sets the board's solution to the found one.
		// If it's invalid, makes the text box say so.
		// Written by Peter
		let newBoard = this.board.copyBoard()
		newBoard.assignUnassignedCandidateLists()
		newBoard.solve()
		if (!this.onlyOneSolution)
			this.board.solutions = newBoard.solutions
		if (newBoard.solutions.length === 0) {
			this.displayFeedback(this.getNoSolutionsFoundMessage(), "danger")
			return false
		}
		return true
	}
	initRandomHintButton() {
		// Method the random hint button calls. Reveals a random tile's correct value.
		// Written by Peter and Gustav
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
						_this.getTextBox().innerHTML = "I've written " + value + " in tile " + getTileRowName(inputTiles[index]) + getTileColumnName(inputTiles[index])
					} catch (e) {
						_this.getTextBox().innerHTML = _this.getMissingCandidateListsMessage()
					}
						break
				} else {
					inputTiles.splice(index, 1)
				}
			}
		})
	}
	candidateListsAreAssigned() {
		// Returns true if all tiles has a non-empty candidate list. False otherwise
		// Written by Peter
		let tiles = this.board.getInputTiles()
		for (let i = 0; i < tiles.length; i++) {
			if (tiles[i].getCandidateList().length === 0)
				return false
		}
		return true
	}
	notesInputHandler(tile, value) {
		// Input: a tile and integer value
		// lets the user write notes in the tiles
		// Written by Peter and Abdulrahman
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
		// The method the "nudge me" button calls. Calls on the hint controller and displays the returned hint string.
		// Written by Peter
		let _this = this
		document.getElementById("nudge-btn").addEventListener("click", function() {
			if (!_this.candidateListsAreAssigned()) {
				_this.displayFeedback(_this.getMissingCandidateListsMessage(), "danger")
				return
			} else if (!_this.isBoardValid())
				return
			_this.getTextBox().innerHTML =_this.board.getHint()  
		})
	}
	initValidateSolutionButton() {
		// One of the method the validate button can call. If the board has more than one solution then this one is used.
		// Tells the player if a filled out board is correct, and if a part-filled out board is so far correct (has no tile with incorrect values)
		// Written by Peter
		let _this = this
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (!_this.isBoardValid())
				return
			if (_this.board.getInputTiles().length === 0) {
				_this.boardSolved = true
				_this.displayFeedback("The sudoku is solved. Congratulations!", "success")
				_this.setUIToDisabled(true)
			} 
			else
				_this.displayFeedback("The board is correct so far.", "success")
		})
	}
	validateBoardHandler() {
		// One of the method the validate button can call. If the board has more only one solution then this one is used.
		// Tells the player if they've inserted the correct values and made the correct candidate list (list that contains the correct value), The incorrect tiles gets highlighted.
		// Written by Peter and Abulrahman
		const _this = this
		document.getElementById("validate-solution-button").addEventListener("click", function() {
			if (!_this.board.solutions.length) _this.displayFeedback("Board has no solutions :/", "danger")
			const invalidUserInputs = _this.board.getInvalidUserInputs()
			const invalidUserLists = _this.board.validateCandidateLists()
			if(!invalidUserInputs.length && !invalidUserLists.length) {
				if (_this.board.getInputTiles().length === 0) {
					_this.boardSolved = true
					_this.displayFeedback("The sudoku is solved. Congratulations!", "success")
					_this.setUIToDisabled(true)
				} else
				_this.displayFeedback("Board is valid :)", "success")
			}
			else {
				if (invalidUserInputs) _this.markInvalidUserInput(invalidUserInputs)
				if (invalidUserLists) _this.markInvalidUserLists(invalidUserLists)
			}
		})
	}
	markInvalidUserInput(invalidUserInputs) { 
		// Input: list of tile with incorrect values
		// Highlights the passed tiles in red
		// Written by Abdulrahman
		invalidUserInputs.map(input=>{
			const inputField = document.getElementById(`${input.getRow()},${input.getColumn()}`)
			inputField.classList.add("invalid-input")
		})
	}
	markInvalidUserLists(invalidUserLists) { 
		// Input: list of tile with incorrect candidate list
		// Highlights the passed tiles in red
		// Written by Peter
		invalidUserLists.map(input=>{
			const inputField = document.getElementById(`${input.getRow()},${input.getColumn()}`)
			inputField.classList.add("invalid-lists")
		})
	}
	handleTimer() {
		// Handles the timer
		// Written by Abdulrahman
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
	noteSwtichButtonHandler() {
		// The method the "notes" button calls. Allows the user to write candidate lists
		// Written by Abdulrahman
		const notesButton = document.getElementById("notes-btn")
		notesButton.addEventListener("click", (e)=>{
			this.isNoteInput = !this.isNoteInput
			notesButton.setAttribute("class", this.isNoteInput ? "btn btn-outline-primary": "btn btn-outline-secondary")
		})

	}
	eraseButtonToggleHandler() {
		// The method the "erase" button calls. Allows the user to delete a tile's candidate list
		// Written by Abdulrahman
		const node = document.getElementById("erase-btn")
		node.addEventListener("click", ()=>{
			this.isEraseInput = !this.isEraseInput
			node.setAttribute("class", this.isEraseInput ? "btn btn-outline-primary": "btn btn-outline-secondary")
		})

	}
	eraseFieldHandler() {
		// Clear input fields content
		// Written by Abdulrahman and Peter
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
	pauseButtonHandler() {
		// The method the pause button calls. Disable the majority of the UI so the player can't keep playing.
		// Written by Abdulrahman
		document.getElementById("pause-play-btn").addEventListener("click", (e)=>{ 
			this.pausedTimer = !this.pausedTimer
			this.setUIToDisabled(this.pausedTimer)
			document.getElementById("grid-wrapper").setAttribute("class",  this.pausedTimer ? "grid-game paused" : "grid-game")
			e.target.setAttribute("class",  this.pausedTimer ? "fa-regular fa-circle-play pause-play-btn fa-2x": "fa-regular fa-circle-pause pause-play-btn fa-2x")
		})

	}
	initAssignCandidatesButton() {
		// The method the "Assign Candidates" button calls. Assign candidates for all logical tiles and syncs the list with the GUI tiles.
		// Written by Peter
		let _this = this
		document.getElementById("assign-candidate-lists-button").addEventListener("click", function() {
			_this.board.assignCandidateLists()
			_this.syncCandidateLists()
			_this.displayFeedback("Candidate lists have been assigned for all input tiles.", "success")
		})
	}
	syncCandidateLists() {
		// Syncs the logical tile objetcs candidate lists with the GUI tiles'
		// Written by Peter and Gustav
		let inputTiles = this.board.getInputTiles()
		for (let i = 0; i < inputTiles.length; i++){
			let string = inputTiles[i].getCandidateList().toString().replaceAll(",", " ")
			this.getTileHTML(inputTiles[i]).setAttribute("placeholder", string)
		}
	}
	setUIToDisabled(boolean) {
		// Input: a boolean signalin if the UI elements should be disabled or not.
		// Written by Abdulrahman and Peter
		if (this.boardSolved) {
			document.getElementById("saveGame").disabled = true
			document.getElementById("pause-play-btn").remove()
			if (!boolean) return
		}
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
		// Method for fading out and removing the loading screen
		// Written by Gustav
		var loadingScreen = document.getElementById("loading-screen")
		var fadeEffect = setInterval(function() {
		if (!loadingScreen.style.opacity) loadingScreen.style.opacity = 1
		if (loadingScreen.style.opacity > 0) loadingScreen.style.opacity -= 0.1
		else {clearInterval(fadeEffect); loadingScreen.remove()}
		}, 50)
	}
	displayFeedback(feedbackText, type) {
		// Input: a string to dispay and the type of feedback
		// Creates the feedback banner and shows the string
		// Written by Abdulrahman
		const feedbackElement = feedbackBanner(feedbackText, type)
		const node = document.getElementById("alert-wrapper")
		if(node.firstElementChild) node.replaceChild(feedbackElement, node.firstElementChild)
		if (!node.firstElementChild) node.appendChild(feedbackElement)
		setTimeout(()=> node.removeChild(feedbackElement), 4000)	
	}
	homeButtonHandler() {
		// The method the "Main menu" button calls.
		// Sends the player back to the main menu.
		// Written by Abdulrahman
		document.getElementById("home-button").addEventListener("click", function() {
			sessionStorage.clear()
			window.location.replace("../start-page/index.html")
		})
	}
	initClear() {
		// The method the "Clear" button calls.
		// Resets the board back to what it looked like at the beginning of the game.
		// Written by Peter
		let _this = this
		document.getElementById("clear").addEventListener("click", function() {
			let inputTiles = document.getElementsByClassName("input-element")
			for (let i = 0; i < inputTiles.length; i++) {
				_this.setValue(inputTiles[i])
				inputTiles[i].disabled = false
				_this.getTileFromHTML(inputTiles[i]).setCandidateList([])
			}
			_this.syncCandidateLists()
			_this.displayFeedback("Cleared input tiles.", "success")
		})
	}
	display() {
		// Calls on all of the methods that creates the UI the user uses during the game.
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
		this.initClear()
	}
}

exports.UI = UI;
