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
    initialBoardValidation() {
        const board = this.board
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                let tile = board[r][c]
                if (!(tile.value === null || tile.value === 0))
                    if (!tile.validValue())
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

    nakedCandidatesPair() {
        //strategy 2
        // Consider changing the function so it doesn't check every pair twice
        // Implement the rest of the strategy (more candidates and more fields
        
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 2){
                let relatedTiles = tiles[i].getRelatedTiles()
                for (let j = 0; j < relatedTiles.length; j++){
                    if (relatedTiles[j].getCandidateList().length === 2 && tiles[i].getCandidateList()[0] === relatedTiles[j].getCandidateList()[0] && tiles[i].getCandidateList()[1] === relatedTiles[j].getCandidateList()[1]){
                        if (tiles[i].isInSameRow(relatedTiles[j])) {
                            for (let k = 0; k < board.length; k++){
                                let currentTile = board[tiles[i].getRow()][k]
                                if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                        didSomething = true
                                }
                            }
                        }
                        else if (tiles[i].isInSameColumn(relatedTiles[j])) {
                            for (let k = 0; k < board.length; k++){
                                let currentTile = board[k][tiles[i].getColumn()]
                                if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                        didSomething = true
                                }
                            }
                        }
                        if (tiles[i].isInSameBox(relatedTiles[j])) {
                            for (let l=0; l< Math.sqrt(board.length); l++) {
                                for (let m=0; m < Math.sqrt(board.length); m++) {
                                    let boxRCoord = tiles[i].getRow() - (tiles[i].getRow() % (Math.sqrt(board.length))) + l
                                    let boxCCoord = tiles[i].getColumn() - (tiles[i].getColumn() % (Math.sqrt(board.length))) + m
                                    let currentTile = board[boxRCoord][boxCCoord]
                                    if (currentTile != tiles[i] && currentTile != relatedTiles[j]){
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                        didSomething = true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        console.log(board)
        return didSomething
    }
    nakedCandidatesTriple() {
        //strategy 2
        // Consider changing the function so it doesn't check every pair twice
        // Implement the rest of the strategy (more candidates and more fields
        
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 3){
                for (let z = 0; z < 3; z++) {
                    let foundOne = false
                    let foundTwo = false
                    let relatedTiles = null
                    if (z === 0)
                        relatedTiles = tiles[i].getRowTiles()
                    else if (z === 1)
                        relatedTiles = tiles[i].getColumnTiles()
                    else if (z === 2)
                        relatedTiles = tiles[i].getBoxTiles()
                    let tile1 = null
                    let tile2 = null
                    for (let j = 0; j < relatedTiles.length; j++){
                        if (relatedTiles[j].getCandidateList().length === 3 && tiles[i].getCandidateList()[0] === relatedTiles[j].getCandidateList()[0] && tiles[i].getCandidateList()[1] === relatedTiles[j].getCandidateList()[1] && tiles[i].getCandidateList()[2] === relatedTiles[j].getCandidateList()[2]) {
                            if (!foundOne) {
                                tile1 = relatedTiles[j]
                                foundOne = true
                                continue
                            }
                            else {
                                tile2 = relatedTiles[j]
                                foundTwo = true
                            }
                        }
                        else if (relatedTiles[j].getCandidateList().length === 2 && tiles[i].getCandidateList().includes(relatedTiles[j].getCandidateList()[0]) && tiles[i].getCandidateList().includes(relatedTiles[j].getCandidateList()[1])) {
                            if (!foundOne) {
                                tile1 = relatedTiles[j]
                                foundOne = true
                                continue
                            }
                            else {
                                tile2 = relatedTiles[j]
                                foundTwo = true
                            }
                        }
                        if (foundTwo) {
                            if (z === 0) {
                                // Checking row
                                for (let k = 0; k < relatedTiles.length; k++){
                                    let currentTile = relatedTiles[k]
                                    if (currentTile != tile1 && currentTile != tile2){
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[2]))
                                            didSomething = true
                                    }
                                }
                            }
                            else if (z === 1) {
                                // Checking column
                                for (let k = 0; k < relatedTiles.length; k++){
                                    let currentTile = relatedTiles[k]
                                    if (currentTile != tile1 && currentTile != tile2){
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[2]))
                                            didSomething = true
                                    }
                                }
                            }
                            else if (z === 2) {
                                // Checking box
                                for (let k = 0; k < relatedTiles.length; k++){
                                    let currentTile = relatedTiles[k]
                                    if (currentTile != tile1 && currentTile != tile2){
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                            didSomething = true
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[2]))
                                            didSomething = true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        console.log(board)
        return didSomething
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
            //console.log(tiles[i].getCandidateList())
        }
    }
    getBoard(){
        return this.board;
    }
}
export default Board
