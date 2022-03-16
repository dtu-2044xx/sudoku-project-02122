class Board {
    constructor(board){
        this.board = board
        this.solutions = []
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

    nakedCandidates() {
        //strategy 2
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 2){
                let relatedTiles = tiles[i].getRelatedTiles()
                for (let j = 0; j < relatedTiles.length; j++){
                    if (relatedTiles.getCandidateList.length === 2 && tiles[i].getCandidateList[0] === relatedTiles[j].getCandidateList[0] && tiles[i].getCandidateList[1] === relatedTiles[j].getCandidateList[1]){
                        if (tiles[i].isInSameRow(relatedTiles[j])) {
                            for (let k = 0; k < board.length; k++){
                                let currentTile = board[tiles[i].getRow()][k]
                                if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    const index0 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[0])
                                    const index1 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[1])
                                    if (index0 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[0], 1)
                                    if (index1 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[1], 1)
                                }
                            }
                        }
                        else if (tiles[i].isInSameColumn(relatedTiles[j])) {
                            for (let k = 0; k < board.length; k++){
                                let currentTile = board[k][tiles[i].getColumn()]
                                if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    const index0 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[0])
                                    const index1 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[1])
                                    if (index0 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[0], 1)
                                    if (index1 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[1], 1)
                                }
                            }
                        }
                        if (tiles[i].isInSameBox(relatedTiles[j])) {
                            for (let i=0; i< Math.sqrt(board.length); i++) {
                                for (let l=0; l < Math.sqrt(board.length); l++) {
                                    let boxRCoord = tiles[i].getRow() - (tiles[i].getRow() % (Math.sqrt(board.length))) + i
                                    let boxCCoord = tiles[i].getColumn() - (tiles[i].getColumn() % (Math.sqrt(board.length))) + l
                                let currentTile = board[boxRCoord][boxCCord]
                                if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    const index0 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[0])
                                    const index1 = currentTile.getCandidateList().indexOf(tiles[i].getCandidateList[1])
                                    if (index0 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[0], 1)
                                    if (index1 != -1)
                                        currentTile.getCandidateList().splice(tiles[i].getCandidateList[1], 1)
                                }
                            }
                        }
                    }
                }
            }
        }
    }console.log(board)}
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
