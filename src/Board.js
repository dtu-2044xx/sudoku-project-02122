import Tile from "./Tile.js";

class Board {
    constructor(){
        this.board = []
        this.solutions = []
    }
    generateBoard() {
        let size = 9 // Amount of tiles in each row and column.
        this.board = 
        [
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0]
        ];
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                this.board[r][c] = new Tile(r, c, null, "", true, size);
            }
        }
        this.generateRelatedTiles();
        for (let r = 0; r < size; r++) {
            console.log("r"+r)
            for (let c = 0; c < size; c++) {
                console.log("c"+c)
                if (Math.random() < 0.5) {
                    do {
                        
        console.log("Here1")
                        this.board[r][c].increaseValue();
                    } while (!this.initialBoardValidation())
                }
            }
        }
        console.log("Here1")
    }
    getInputTiles() {
        const board = this.board
        let inputTilesList = []
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if (board[r][c].getIsTextfield())
                    inputTilesList.push(board[r][c])
            }
        }
        return inputTilesList
    }
    generateRelatedTiles() {
        const board = this.board
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c< board.length; c++){
                let relatedTilesList = []
                for (let i=0; i< Math.sqrt(board.length); i++) {
                    for (let l=0; l < Math.sqrt(board.length); l++) {
                        let boxRCoord = r - (r % (Math.sqrt(board.length))) + i
                        let boxCCoord = c - (c % (Math.sqrt(board.length))) + l
    
                        if (!(c === boxCCoord && r === boxRCoord)) 
                            relatedTilesList.push(board[boxRCoord][boxCCoord])
                    }
                }
                for (let i=0; i<board.length; i++) {
                    if (!((r == i) || relatedTilesList.includes(board[i][c])))
                        relatedTilesList.push(board[i][c])
                    if (!((c == i) || relatedTilesList.includes(board[r][i])))
                        relatedTilesList.push(board[r][i])
                }
                board[r][c].setRelatedTiles(relatedTilesList)
            }
        }
    }
    checkBoard(){
        const board = this.board
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if (!board[r][c].validValue())
                    return false
            }
        }
        return true
    }
    boardToString(){
        const board = this.board
        let output = "" + Math.sqrt(board.length) + ";" + Math.sqrt(board.length) + "\n"
        for (let r = 0; r < board.length; r++){
            output += board[r][0].value
            for (let c = 1; c < board.length; c++){
                output += ";" + board[r][c].value
            }
            output += "\n"
        }
        return output
    }
    bruteforce() {
        const board = this.board
        let tiles = this.getInputTiles()
        let i = 0
        while (true) {
            if (i === -1)
                break
            do {
                if (!(tiles[i].increaseValue())) {
                    i -= 2
                    break
                }
            } while (!tiles[i].validValue());
            if (this.checkBoard()) {
                this.solutions[this.solutions.length] = this.boardToString()
                i--
            }
            i++
        }
        console.log("Amount of solutions: " + this.solutions.length)
        console.log(this.solutions)
    }
    fillOneOptionTiles() {
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i=0; i<tiles.length; i++) {
            let relatedTiles = tiles[i].getRelatedTiles()
            let MissingNumbers = [1,2,3,4,5,6,7,8,9]
            for (let j=0; j<relatedTiles.length; j++) {
                let value = relatedTiles[j].getValue()
                if (MissingNumbers.includes(value)) {
                   MissingNumbers.splice(MissingNumbers.indexOf(value),1)
                }
            }
            if (MissingNumbers.length == 1) {
                tiles[i].setValue(MissingNumbers.pop())
            } else {
                tiles[i].setCandidateList(MissingNumbers)
            }
            console.log(tiles[i].getCandidateList())
        }
    }
    getBoard(){
        return this.board;
    }
}
export default Board
