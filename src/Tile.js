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
        if (this.value === null || this.value === 0)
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
        let rowBool = this.getRow() - this.getRow() % Math.sqrt(this.boardSize) === tile.getRow() - tile.getRow() % Math.sqrt(tile.boardSize)
        let columnBool = this.getColumn() - this.getColumn() % Math.sqrt(this.boardSize) === tile.getColumn() - tile.getColumn() % Math.sqrt(tile.boardSize)
        return rowBool && columnBool
    }
    isInSameRow(tile){
        return this.getRow() === tile.getRow()
    }
    isInSameColumn(tile){
        return this.getColumn() === tile.getColumn()
    }
    getIsTextfield() {
        return this.isTextfield
    }
    increaseValue() {
        this.value++
        if (this.value === this.boardSize + 1) {
            this.value = 0
            return false
        }
        return true
    }
    setRelatedTiles(relatedTiles) {
        this.relatedTiles = relatedTiles
    }
    getRelatedTiles() {
        return this.relatedTiles;
    }
    getRowTiles() {
        let returnTiles = []
        for (let i = 0; i < this.relatedTiles.length; i++){
            if (this.isInSameRow(this.relatedTiles[i]))
                returnTiles.push(this.relatedTiles[i])
        }
        return returnTiles
    }
    getColumnTiles() {
        let returnTiles = []
        for (let i = 0; i < this.relatedTiles.length; i++){
            if (this.isInSameColumn(this.relatedTiles[i]))
                returnTiles.push(this.relatedTiles[i])
        }
        return returnTiles
    }
    getBoxTiles() {
        let returnTiles = []
        for (let i = 0; i < this.relatedTiles.length; i++){
            if (this.isInSameBox(this.relatedTiles[i]))
                returnTiles.push(this.relatedTiles[i])
        }
        return returnTiles
    }
    removeFromCandidateList(candidate){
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
    getCoordiante(){
        return this.coordiante
    }
    setValue(val){
        this.value=val
    }
}
export default Tile;
