class Tile {
    constructor(r, c, value, note, candidate, isTextfield){
        this.value=value
        this.note=note
        this.candidate=candidate
        this.c=c
        this.r=r
        this.relatedTiles=null
        this.isTextfield=isTextfield
    }

    validValue() {
        //console.log("this.value: " + this.value)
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
        if (this.value === 10) {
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
     getCandidate(){
        return this.candidate
    }
     getCoordiante(){
        return this.coordiante
    }
    setValue(val){
        this.value=val
    }
}
export default Tile

