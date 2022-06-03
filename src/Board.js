const {Tile} = require("./Tile.js")

class Board {
    constructor(){
        this.board = []
        this.solutions = []
    }
    setBoard(board) {
        this.board = board
        this.generateRelatedTiles()
    }
    generateBoard(difficulty) {
        let size = 9 // Amount of tiles in each row and column.
        this.board = [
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
        this.randomValidBoard()

        const difficulties = new Map();
        difficulties.set("hard", 17);
        difficulties.set("medium", 25);
        difficulties.set("easy", 30);
    
        let numbersRemoved = 0;
        let numbersToRemove = size*size-difficulties.get(difficulty);
        while (numbersRemoved != numbersToRemove) {
            for (let r = 0; r < size; r++) {
                for (let c = 0; c < size; c++) {
                    if (numbersRemoved === numbersToRemove) {
                        break;
                    } else if (Math.random() < 0.5 && this.board[r][c].getValue() != null) {
                        this.board[r][c].setValue(null);
                        this.board[r][c].setIsTextfield(true)
                        numbersRemoved++;
                    }
                }
            if (numbersRemoved === numbersToRemove) break;
            }
        }
    }
    getInputTiles() {
        const board = this.board;
        let inputTilesList = [];
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getIsTextfield()) inputTilesList.push(board[r][c]);
            }
        }
        return inputTilesList;
    }    
    generateRelatedTiles() {
        const board = this.board;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                let relatedTilesList = [];
                for (let i = 0; i < Math.sqrt(board.length); i++) {
                    for (let l = 0; l < Math.sqrt(board.length); l++) {
                        let boxRCoord = r - (r % Math.sqrt(board.length)) + i;
                        let boxCCoord = c - (c % Math.sqrt(board.length)) + l;
    
                        if (!(c === boxCCoord && r === boxRCoord))
                            relatedTilesList.push(board[boxRCoord][boxCCoord]);
                    }
                }
                for (let i = 0; i < board.length; i++) {
                    if (!(r == i || relatedTilesList.includes(board[i][c])))
                        relatedTilesList.push(board[i][c]);
                    if (!(c == i || relatedTilesList.includes(board[r][i])))
                        relatedTilesList.push(board[r][i]);
                }
                board[r][c].setRelatedTiles(relatedTilesList);
            }
        }
    }    
    checkBoard() {
        const board = this.board;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (!board[r][c].validValue()) return false;
            }
        }
        return true;
    }
    initialBoardValidation() {
        const board = this.board;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                let tile = board[r][c];
                if (!(tile.value === null || tile.value === 0))
                    if (!tile.validValue()) return false;
            }
        }
        return true;
    }
    boardToString() {
        const board = this.board;
        let output = "" + Math.sqrt(board.length) + ";" + Math.sqrt(board.length) + "\n";
        for (let r = 0; r < board.length; r++) {
            output += board[r][0].value;
            for (let c = 1; c < board.length; c++) {
                output += ";" + board[r][c].value;
            }
            output += "\n";
        }
        return output;
    }
    nakedCandidates(int) {
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === int){
                for (let z = 0; z < 3; z++) {
                    let found = []
                    for (let j = 0; j < int - 1; j++)
                        found.push(false)
                    let relatedTiles = null
                    if (z === 0)
                        relatedTiles = tiles[i].getRowTiles()
                    else if (z === 1)
                        relatedTiles = tiles[i].getColumnTiles()
                    else if (z === 2)
                        relatedTiles = tiles[i].getBoxTiles()
                    let tile = []
                    for (let j = 0; j < int - 1; j++)
                        tile.push(null)
                    for (let j = 0; j < relatedTiles.length; j++){
                        let includesAll = true
                        if (relatedTiles[j].getCandidateList().length < 2)
                            continue
                        for (let candidateIndex = 0; candidateIndex < relatedTiles[j].getCandidateList().length; candidateIndex++) {
                            if (!tiles[i].getCandidateList().includes(relatedTiles[j].getCandidateList()[candidateIndex])) {
                                includesAll = false
                                break
                            }
                        }
                        if (!includesAll)
                            continue
                        let shouldContinue = false
                        for (let k = 0; k < int - 2; k++) {
                            if (!found[k]) {
                                tile[k] = relatedTiles[j]
                                found[k] = true
                                shouldContinue = true
                                break
                            }
                        }
                        if (shouldContinue)
                            continue
                        else {
                            tile[int - 2] = relatedTiles[j]
                            found[int - 2] = true
                        }

                        if (found[int - 2]) {
                            for (let k = 0; k < relatedTiles.length; k++) {
                                let currentTile = relatedTiles[k]
                                if (!tile.includes(currentTile)) {
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[0]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[1]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[2]))
                                        didSomething = true
                                    if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[3]))
                                        didSomething = true
                                }
                            }
                        }
                    }
                }
            }
        }
        return didSomething
    }
    solve(){
        this.assignCandidateLists()
		while (true) {
			if (this.fillOneOptionTiles())
				continue
			if (this.nakedCandidates(2))
				continue
			if (this.nakedCandidates(3))
				continue
			if (this.nakedCandidates(4))
				continue
			break
		}
		this.bruteforce()
    }
    bruteforce() {
        console.log("bruteforce...")
        const board = this.board;
        let tiles = this.getInputTiles();

        let i = 0;
        if(this.checkBoard()){
            if (!this.solutions.includes( this.boardToString())) this.solutions.push(this);
            return 
        }
        while (true) {
            if (i === -1 || i === tiles.length) break;
            do {
                if (!tiles[i].increaseValue()) {
                    i -= 2;
                    break;
                }
            } while (!tiles[i].validValue());
            if (this.checkBoard()) {
                if (!this.solutions.includes( this.boardToString())){ 
                    this.solutions.push(this); 
                    break;
                }
                i--;
            }
            i++;
        }
    }
    randomValidBoard() {
        let tiles = this.getInputTiles();
        let i = 0;
        let tilesNums = []

        for (let j=0; j<tiles.length; j++) {
            tilesNums[j] = [1,2,3,4,5,6,7,8,9].sort(()=>Math.random() - 0.5)
            tiles[j].setIsTextfield(false)
        }

        while (true) {
            if (i === -1 || i === tiles.length) break;
            do {
                if (tilesNums[i].length == 0) {
                    tiles[i].setValue(0)
                    tilesNums[i] = [1,2,3,4,5,6,7,8,9].sort(()=>Math.random() - 0.5)
                    i -= 2
                    break
                }
                tiles[i].setValue(tilesNums[i].pop())
            } while (!tiles[i].validValue())
            i++
        }
    }
    fillOneOptionTiles() {
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 1){
                let value = tiles[i].getCandidateList().pop()
                tiles[i].setValue(value)
                tiles[i].setIsTextfield(false)
                let relatedTiles = tiles[i].getRelatedTiles()
                for (let j = 0; j < relatedTiles.length; j++){
                    relatedTiles[j].removeFromCandidateList(value)
                }
                didSomething = true
            }
        }
        return didSomething
    }
    assignCandidateLists() {
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            let relatedTiles = tiles[i].getRelatedTiles()
            let candidateList = []
            for (let j = 0; j < board.length; j++)
                candidateList.push(j + 1)
            for (let j = 0; j < relatedTiles.length; j++) {
                let value = relatedTiles[j].getValue()
                if (candidateList.includes(value)) {
                    candidateList.splice(candidateList.indexOf(value),1)
                }
            }
        tiles[i].setCandidateList(candidateList)
        }
    }
    getBoard(){
        return this.board;
    }
    getSolutions() {
        return this.solutions;
    }
}
exports.Board = Board;
