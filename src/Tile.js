/*
This file desribe the class Tile.
It represents the logical part of a sudoku board tile.
Written by everyone in the group. The bigger/complex/non-trivial methods has specific names for who made them.
*/
class Tile {
	constructor(r, c, value, note, isTextfield, boardSize){
		this.value=value
		this.note=note
		this.candidates=[]
		this.c=c
		this.r=r
		this.relatedTiles=null
		this.isTextfield=isTextfield
		this.boardSize = boardSize
		this.userValue = null
	}
	setUserValue(value) {
		this.userValue = value
	}
	getUserValue(){
		return this.userValue
	}
	validValue() {
		// Returns a boolean that states of the tile's current value does not conflict with its related tile's values
		// Written by Gustav and Peter
		if (this.value === null || this.value === 0 || isNaN(this.value))
			return false
		for (const tile of this.relatedTiles) {
			if (this.value === tile.value)
				return false
		}
		return true
	}
	getColumn(){
		return this.c
	}
	getRow() {
		return this.r
	}
	isInSameBox(tile){
		// Checks if the passed tile is in the same box as the tile that called the method.
		// Written by Peter
		let rowBool = this.getRow() - this.getRow() % Math.sqrt(this.boardSize) === tile.getRow() - tile.getRow() % Math.sqrt(tile.boardSize)
		let columnBool = this.getColumn() - this.getColumn() % Math.sqrt(this.boardSize) === tile.getColumn() - tile.getColumn() % Math.sqrt(tile.boardSize)
		return rowBool && columnBool
	}
	isInSameRow(tile){
		// Checks if the passed tile is in the same row as the tile that called the method.
		// Written by Peter
		return this.getRow() === tile.getRow()
	}
	isInSameColumn(tile) {
		// Checks if the passed tile is in the same column as the tile that called the method.
		// Written by Peter
	    return this.getColumn() === tile.getColumn()
	}
	getBoardSize() {
	    return this.boardSize;
	}
	getIsTextfield() {
		return this.isTextfield
	}
	setIsTextfield(bool) {
		this.isTextfield = bool;
	}
	increaseValue() {
		// The tile's value is set to the next element in its candidate list.
		// Written by Peter and Gustav
		if (this.value === null) {
			this.value = this.candidates[0]
			return true
		}
		let index = this.candidates.indexOf(this.value) + 1
		if (index === this.candidates.length) {
			this.value = null
			return false
		}
		this.value = this.candidates[index]
		return true
	}
	setRelatedTiles(relatedTiles) {
		this.relatedTiles = relatedTiles
	}
	getRelatedTiles() {
		return this.relatedTiles;
	}
	getRowTiles() {
		// returns a list of tile that share the same row as the tile that called the function
		// Written by Peter
		let returnTiles = []
		for (let i = 0; i < this.relatedTiles.length; i++){
			if (this.isInSameRow(this.relatedTiles[i]))
				returnTiles.push(this.relatedTiles[i])
		}
		return returnTiles
	}
	getColumnTiles() {
		// returns a list of tile that share the same column as the tile that called the function
		// Written by Peter
		let returnTiles = []
		for (let i = 0; i < this.relatedTiles.length; i++){
			if (this.isInSameColumn(this.relatedTiles[i]))
				returnTiles.push(this.relatedTiles[i])
		}
		return returnTiles
	}
	getBoxTiles() {
		// returns a list of tile that share the same box as the tile that called the function
		// Written by Peter
		let returnTiles = []
		for (let i = 0; i < this.relatedTiles.length; i++){
			if (this.isInSameBox(this.relatedTiles[i]))
				returnTiles.push(this.relatedTiles[i])
		}
		return returnTiles
	}
	keepOnlyCandidateList(candidates) {
		// Removes the candidates that is not in the passed list of candidates.
		// Written by Mathias
		let list = []
		this.candidates.forEach(candidate => {
			if(candidates.includes(candidate)) list.push(candidate)
		})
		this.setCandidateList(list)
	}
	removeFromCandidateList(candidate) {
		// Removes the passed candidate from the tile's candidate list
		// Written by Peter
		const index = this.candidates.indexOf(candidate)
		if (index != -1) {
			this.candidates.splice(index, 1)
			return true
		}
		return false
	}
	getValue(){
		return this.value
	}
	getNote(){
		return this.note
	}
	setCandidateList(list) {
		this.candidates = list
	}
	getCandidateList() {
		return this.candidates
	}
	setValue(value) {
	    this.value = value;
	}
	removeCandidateFromRelatedTiles(value) {
		// Removes the passed candidate from the tile's related tile's candidate list
		// Written by Peter
		let relatedTiles = this.getRelatedTiles()
		for (let i = 0; i < relatedTiles.length; i++)
			relatedTiles[i].removeFromCandidateList(value)
	}
	assignCandidateList() {
		// Assign the tile's candidates attribute.
		// Written by Peter
		let relatedTiles = this.getRelatedTiles()
		// Fill the potential candidate list with all of the possible values
		let candidateList = []
		for (let j = 0; j < this.boardSize; j++)
			candidateList.push(j + 1)
		// Go through each of the tile's related tiles and remove their values from the candidate list
		for (let j = 0; j < relatedTiles.length; j++) {
			let value = relatedTiles[j].getValue()
			if (candidateList.includes(value)) {
				candidateList.splice(candidateList.indexOf(value),1)
			}
		}
        // Assign the finished list to the tile
        this.setCandidateList(candidateList)
	}
}
exports.Tile = Tile;
