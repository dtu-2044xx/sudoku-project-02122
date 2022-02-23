class Tile {
    constructor(x, y, value, note, canidate,){
        this.value=value
        this.note=note
        this.canidate=canidate
        this.x=x
        this.y=y
    }

     getValue(){
        return this.value
    }
     getNote(){
        return this.note
    }
     getCanidate(){
        return this.canidate
    }
     getCoordiante(){
        return this.coordiante
    }
    setValue(val){
        this.value=val
    }
}
export default Tile

