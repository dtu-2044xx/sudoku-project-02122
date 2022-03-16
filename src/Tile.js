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
export default Tile

