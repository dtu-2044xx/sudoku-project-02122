import Tile from "./Tile.js";

class Board {
    constructor(){
        this.board = []
        this.solutions = []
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

  nakedCandidates() {
    //strategy 2
    // Consider changing the function so it doesn't check every pair twice
    // Implement the rest of the strategy (more candidates and more fields

    // console.log("Entering function.")
    let didSomething = false;
    const board = this.board;
    let tiles = this.getInputTiles();
    for (let i = 0; i < tiles.length; i++) {
      if (tiles[i].getCandidateList().length === 2) {
        let relatedTiles = tiles[i].getRelatedTiles();
        for (let j = 0; j < relatedTiles.length; j++) {
          if (
            relatedTiles[j].getCandidateList().length === 2 &&
            tiles[i].getCandidateList()[0] ===
              relatedTiles[j].getCandidateList()[0] &&
            tiles[i].getCandidateList()[1] ===
              relatedTiles[j].getCandidateList()[1]
          ) {
            // console.log("Found a match (tiles[i].r,c = " + tiles[i].getRow() + "," + tiles[i].getColumn() + ", relatedTiles[j].r,c = " + relatedTiles[j].getRow() + "," + relatedTiles[j].getColumn() + ").")
            // console.log("tiles[i] candidate list: " + tiles[i].getCandidateList())
            // console.log("relatedTiles[j] candidate list: " + relatedTiles[j].getCandidateList())
            if (tiles[i].isInSameRow(relatedTiles[j])) {
              // console.log("inSameRow: tile.r,c = " + tiles[i].getRow() + "," + tiles[i].getColumn() + ". relatedTiles[j].r,c = " + relatedTiles[j].getRow() + "," + relatedTiles[j].getColumn() + ".")
              for (let k = 0; k < board.length; k++) {
                let currentTile = board[tiles[i].getRow()][k];
                if (currentTile != tiles[i] && currentTile != relatedTiles[j]) {
                  // console.log("cTile.r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".\ncTile CandidateList Start = " + currentTile.getCandidateList())
                  const index0 = currentTile
                    .getCandidateList()
                    .indexOf(tiles[i].getCandidateList()[0]);
                  if (index0 != -1) {
                    // console.log("Removing " + currentTile.getCandidateList()[0] + " from tile: r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".")
                    // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                    //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index0)
                    // }
                    // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                    //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index0)
                    // }
                    currentTile.getCandidateList().splice(index0, 1);
                    didSomething = true;
                    // console.log("new CandidateList " + currentTile.getCandidateList())
                  }
                  const index1 = currentTile
                    .getCandidateList()
                    .indexOf(tiles[i].getCandidateList()[1]);

                  if (index1 != -1) {
                    // console.log("Removing " + currentTile.getCandidateList()[1] + " from tile: r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".")
                    // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                    //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index1)
                    // }
                    // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                    //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index1)
                    // }
                    currentTile.getCandidateList().splice(index1, 1);
                    didSomething = true;
                    // console.log("new CandidateList " + currentTile.getCandidateList())
                  }
                }
              }
            } else if (tiles[i].isInSameColumn(relatedTiles[j])) {
              // console.log("inSameColumn: tile.r,c = " + tiles[i].getRow() + "," + tiles[i].getColumn() + ". relatedTiles[j].r,c = " + relatedTiles[j].getRow() + "," + relatedTiles[j].getColumn() + ".")
              for (let k = 0; k < board.length; k++) {
                let currentTile = board[k][tiles[i].getColumn()];
                if (currentTile != tiles[i] && currentTile != relatedTiles[j]) {
                  const index0 = currentTile
                    .getCandidateList()
                    .indexOf(tiles[i].getCandidateList()[0]);
                  if (index0 != -1) {
                    // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                    //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index0)
                    // }
                    // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                    //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index0)
                    // }
                    currentTile.getCandidateList().splice(index0, 1);
                    didSomething = true;
                  }
                  const index1 = currentTile
                    .getCandidateList()
                    .indexOf(tiles[i].getCandidateList()[1]);
                  if (index1 != -1) {
                    // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                    //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index1)
                    // }
                    // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                    //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                    //     console.log("Removing index: " + index1)
                    // }
                    currentTile.getCandidateList().splice(index1, 1);
                    didSomething = true;
                  }
                }
              }
            }
            if (tiles[i].isInSameBox(relatedTiles[j])) {
              // console.log("inSameBox: tile.r,c = " + tiles[i].getRow() + "," + tiles[i].getColumn() + ". relatedTiles[j].r,c = " + relatedTiles[j].getRow() + "," + relatedTiles[j].getColumn() + ".")
              for (let l = 0; l < Math.sqrt(board.length); l++) {
                for (let m = 0; m < Math.sqrt(board.length); m++) {
                  let boxRCoord =
                    tiles[i].getRow() -
                    (tiles[i].getRow() % Math.sqrt(board.length)) +
                    l;
                  let boxCCoord =
                    tiles[i].getColumn() -
                    (tiles[i].getColumn() % Math.sqrt(board.length)) +
                    m;
                  let currentTile = board[boxRCoord][boxCCoord];
                  if (
                    currentTile != tiles[i] &&
                    currentTile != relatedTiles[j]
                  ) {
                    // console.log("inBox, cTile.r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".\ncTile CandidateList Start = " + currentTile.getCandidateList())
                    const index0 = currentTile
                      .getCandidateList()
                      .indexOf(tiles[i].getCandidateList()[0]);
                    if (index0 != -1) {
                      // console.log("Removing " + currentTile.getCandidateList()[0] + " from tile: r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".")
                      // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                      //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                      //     console.log("Removing index: " + index0)
                      // }
                      // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                      //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                      //     console.log("Removing index: " + index0)
                      // }
                      currentTile.getCandidateList().splice(index0, 1);
                      didSomething = true;
                      // console.log("new CandidateList " + currentTile.getCandidateList())
                    }
                    const index1 = currentTile
                      .getCandidateList()
                      .indexOf(tiles[i].getCandidateList()[1]);
                    if (index1 != -1) {
                      // console.log("Removing " + currentTile.getCandidateList()[1] + " from tile: r,c = " + currentTile.getRow() + "," + currentTile.getColumn() + ".")
                      // if (currentTile.getRow() === 0 && currentTile.getColumn() === 4) {
                      //     console.log("MOD0,4: Candiate list before modifying: " + currentTile.getCandidateList())
                      //     console.log("Removing index: " + index1)
                      // }
                      // if (currentTile.getRow() === 3 && currentTile.getColumn() === 4) {
                      //     console.log("MOD3,4: Candiate list before modifying: " + currentTile.getCandidateList())
                      //     console.log("Removing index: " + index1)
                      // }
                      currentTile.getCandidateList().splice(index1, 1);
                      didSomething = true;
                      //console.log("new CandidateList " + currentTile.getCandidateList())
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    console.log(board);
    return didSomething;
  }
  bruteforce(onlyFindOne) { 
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
    console.log("Amount of solutions: " + this.solutions.length);
    console.log(this.solutions);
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
      if (MissingNumbers.length == 1) {
        tiles[i].setValue(MissingNumbers.pop());
      } else {
        tiles[i].setCandidateList(MissingNumbers);
      }
      //console.log(tiles[i].getCandidateList())
    }
  getBoard() {
    return this.board;
  }
}
export default Board;
