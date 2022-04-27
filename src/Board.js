const {Tile} = require("./Tile.js")

class Board {
    constructor(){
        this.board = []
        this.solutions = []
    }
    setBoard(board) {
        this.board = board
    }
    generateBoard(difficulty) {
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
    nakedCandidatesPair() {
        //strategy 2
        // Consider changing the function so it doesn't check every pair twice
        
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 2){
                let relatedTiles = tiles[i].getRelatedTiles()
                for (let j = 0; j < relatedTiles.length; j++){
                    if (relatedTiles[j].getCandidateList().length === 2 && tiles[i].getCandidateList()[0] === relatedTiles[j].getCandidateList()[0] && tiles[i].getCandidateList()[1] === relatedTiles[j].getCandidateList()[1]){
                        let tilesToModify = null
                        if (tiles[i].isInSameRow(relatedTiles[j]))
                            tilesToModify = tiles[i].getRowTiles()
                        else if (tiles[i].isInSameColumn(relatedTiles[j]))
                            tilesToModify = tiles[i].getColumnTiles()
                        else if (tiles[i].isInSameBox(relatedTiles[j]))
                            if (tilesToModify === null)
                                tilesToModify = tiles[i].getBoxTiles()
                            else
                                tilesToModify = tilesToModify.concat(tiles[i].getBoxTiles())
                        else 
                            tilesToModify = 0

                        for (let k = 0; k < tilesToModify.length; k++){
                            let currentTile = tilesToModify[k]
                            if (currentTile != relatedTiles[j]){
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
        console.log("nakedCandidatesPair():")
        console.log(board)
        return didSomething
    }
    nakedCandidatesTriple() {
        //strategy 2
        // Consider changing the function so it doesn't check every pair twice
        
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
                        // Consider doing using the for-loop like it is done in nakedCandidatesQuads() to not have if-statements twice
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
        console.log("nakedCandidatesTriple():")
        //console.log(board)
        return didSomething
    }

    nakedCandidatesQuads() {
        //strategy 2
        // Consider changing the function so it doesn't check every pair twice
        
        let didSomething = false
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            if (tiles[i].getCandidateList().length === 4){
                // console.log("Found tileMain: r,c = " + tiles[i].getRow() + "," + tiles[i].getColumn())
                for (let z = 0; z < 3; z++) {
                    let foundOne = false
                    let foundTwo = false
                    let foundThree = false
                    let relatedTiles = null
                    if (z === 0)
                        relatedTiles = tiles[i].getRowTiles()
                    else if (z === 1)
                        relatedTiles = tiles[i].getColumnTiles()
                    else if (z === 2)
                        relatedTiles = tiles[i].getBoxTiles()
                    let tile1 = null
                    let tile2 = null
                    let tile3 = null
                    for (let j = 0; j < relatedTiles.length; j++){
                        let includesAll = true
                        if (relatedTiles[j].getCandidateList().length < 2)
                            continue
                        for (let candidateIndex = 0; candidateIndex < relatedTiles[j].getCandidateList().length; candidateIndex++){
                            if (!tiles[i].getCandidateList().includes(relatedTiles[j].getCandidateList()[candidateIndex])) {
                                includesAll = false
                                break
                            }
                        }
                        if (!includesAll)
                            continue
                        if (!foundOne) {
                            tile1 = relatedTiles[j]
                            foundOne = true
                            continue
                        } else if (!foundTwo) {
                            tile2 = relatedTiles[j]
                            foundTwo = true
                            continue
                        }
                        else {
                            tile3 = relatedTiles[j]
                            foundThree = true
                        }
                        
                        if (foundThree) {
                            for (let k = 0; k < relatedTiles.length; k++){
                                let currentTile = relatedTiles[k]
                                if (currentTile != tile1 && currentTile != tile2 && currentTile != tile3){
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
        console.log("nakedCandidatesQuads():")
        //console.log(board)
        return didSomething
    }
  bruteforce(onlyFindOne) {
    const board = this.board;
    let tiles = this.getInputTiles();
    let i = 0;
    while (true) {
      if (i === -1 || i === tiles.length) break;
      do {
        if (!tiles[i].increaseValue()) {
          i -= 2;
          break;
        }
      } while (!tiles[i].validValue());
      if (this.checkBoard() && !onlyFindOne) {
        this.solutions[this.solutions.length] = this.boardToString();
        i--;
      }
      i++;
    }
  }
    shuffle(o) {
        for(var j, x, i = o.length; i; j = parseInt(Math.random() * i), x = o[--i], o[i] = o[j], o[j] = x);
        return o;
    }
    randomValidBoard() {
        let tiles = this.getInputTiles();
        let i = 0;
        let tilesNums = []

        for (let j=0; j<tiles.length; j++) {
            tilesNums[j] = this.shuffle([1,2,3,4,5,6,7,8,9])
            tiles[j].setIsTextfield(false)
        }

        while (true) {
            if (i === -1 || i === tiles.length) break;
            do {
                if (tilesNums[i].length == 0) {
                    tiles[i].setValue(0)
                    tilesNums[i] = this.shuffle([1,2,3,4,5,6,7,8,9])
                    i -= 2
                    break
                }
                tiles[i].setValue(tilesNums[i].pop())
            } while (!tiles[i].validValue())
            i++
        }
    }
    fillOneOptionTilesWithoutAssigningCandidateList() {
      let didSomething = false
      const board = this.board
      let tiles = this.getInputTiles()
      for (let i = 0; i < tiles.length; i++){
          if (tiles[i].getCandidateList().length === 1){
              let value = tiles[i].getCandidateList().pop()
              tiles[i].setValue(value)
              let relatedTiles = tiles[i].getRelatedTiles()
              for (let j = 0; j < relatedTiles.length; j++){
                  relatedTiles[j].removeFromCandidateList(value)
              }
              didSomething = true
          }
      }
      console.log("fillOneOptionTilesWithoutAssigningCandidateList():")
      console.log(board)
      return didSomething
  }
  assignCandidateListWithoutFillOneOptionTiles() {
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
  // fillOneOptionTiles() {
  //     const board = this.board
  //     let tiles = this.getInputTiles()
  //     for (let i=0; i<tiles.length; i++) {
  //         let relatedTiles = tiles[i].getRelatedTiles()
  //         // Consider making this work with all board sizes
  //         let MissingNumbers = [1,2,3,4,5,6,7,8,9]
  //         for (let j=0; j<relatedTiles.length; j++) {
  //             let value = relatedTiles[j].getValue()
  //             if (MissingNumbers.includes(value)) {
  //                MissingNumbers.splice(MissingNumbers.indexOf(value),1)
  //             }
  //         }
  //         if (MissingNumbers.length == 1) {
  //             tiles[i].setValue(MissingNumbers.pop())
  //         } else {
  //             tiles[i].setCandidateList(MissingNumbers)
  //         }
  //         //console.log(tiles[i].getCandidateList())
  //     }
  // }
  getBoard(){
      return this.board;
  }
}
exports.Board = Board;
