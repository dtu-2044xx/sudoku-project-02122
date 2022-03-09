class Board {
    constructor(board){
        this.board = board
    }
    getInputTiles() {
        let inputTilesList = []
        for (let r = 0; r<9; r++){
            for (let c = 0; c<9; c++){
                if (this.board[r][c].getIsTextfield())
                    inputTilesList.push(this.board[r][c])
            }
        }
        return inputTilesList
    }

    generateRelatedTiles() {
        const board = this.board
        for (let r = 0; r<9; r++){
            for (let c = 0; c<9; c++){
                let relatedTilesList = []
                for (let i=0; i<3; i++) {
                    for (let l=0; l<3; l++) {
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
    getBoard(){
        return this.board;
    }
    bruteforce() {
        const board = this.board
        let inputTiles = this.getInputTiles()
        for (let i=0; i<inputTiles.length; i++) {
            do {
                if (!(inputTiles[i].increaseValue())) {
                    i -= 2
                    break
                }
            } while (!(inputTiles[i].validValue()));
        }
    }
}

export default Board