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
    generateBoard(difficulty, sizeP) {
        let size = parseInt(sizeP.valueOf())
        this.board = Array.from(Array(size), _ => Array(size).fill(0))
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                this.board[r][c] = new Tile(r, c, null, "", true, size);
            }
        }
        this.generateRelatedTiles();
        this.randomValidBoard(size)

        const difficulties = new Map();
        difficulties.set("hard", parseInt((17*size*size)/81))
        difficulties.set("medium", parseInt((25*size*size)/81))
        difficulties.set("easy", parseInt((30*size*size)/81))
    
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
    getRowTiles(int) {
        return this.board[int]
    }
    getColumnTiles(int) {
        let arr = []
        for (let i = 0; i < this.board.length; i++) {
            arr.push(this.board[i][int])
        }
        // let arr = this.board[this.board.length - 1][int].getColumnTiles()
        // arr.push(this.board[this.board.length - 1][int])
        return arr
    }
    getBoxTiles(int) {
        let a = Math.floor((Math.sqrt(this.board.length) * int) / this.board.length) * Math.sqrt(this.board.length)
        let b = (Math.sqrt(this.board.length) * int) % this.board.length
        let arr = [this.board[a][b]]
        let arr2 = this.board[a][b].getBoxTiles()
        arr = arr.concat(arr2)
        return arr
    }
    hiddenSingles(hint) {
        console.log(this.boardValueToArray())
        console.log(this.board[0][8].value)
        console.log("Solver: Finding hidden singles")
        let hintString = ""
        for (let rowColumnBoxIndex = 0; rowColumnBoxIndex < this.board.length; rowColumnBoxIndex++) {
            for (let z = 0; z < 3; z++) {
                let tiles = null
                if (z === 0)
                    tiles = this.getRowTiles(rowColumnBoxIndex)
                else if (z === 1)
                    tiles = this.getColumnTiles(rowColumnBoxIndex)
                else if (z === 2)
                    tiles = this.getBoxTiles(rowColumnBoxIndex)
                for (let candidate = 1; candidate < this.board.length + 1; candidate++ ) {
                    let amount = 0
                    let tileIndexWithCandidate = null
                    for (let tileIndex = 0; tileIndex < tiles.length; tileIndex++) {
                        if (tiles[tileIndex].getCandidateList().includes(candidate)) {
                            amount++
                            tileIndexWithCandidate = tileIndex
                        }
                    }
                    if (amount === 1) {
                        if (!hint) {
                            console.log("Changing board")
                            tiles[tileIndexWithCandidate].setValue(candidate)
                            tiles[tileIndexWithCandidate].setCandidateList([])
                            tiles[tileIndexWithCandidate].removeCandidateFromRelatedTiles(candidate)
                            tiles[tileIndexWithCandidate].setIsTextfield(false)
                        }
                        if (hintString == "") {
                            let rowColumnBoxString = ""
                            if (z === 0)
                                rowColumnBoxString = "row"
                            else if (z === 1)
                                rowColumnBoxString = "column"
                            else if (z === 2)
                                rowColumnBoxString = "box"
                            hintString = "Use Hidden Singles on " + rowColumnBoxString + " " + (rowColumnBoxIndex + 1)
                        }
                    }
                }
            }
        }
        let didSomething
        if (hintString == "")
            didSomething = false
        else
            didSomething = true
        console.log("Solver: Found hidden singles = ", didSomething)
        return hintString
    }
    nakedCandidates(int, hint) {
        // I don't think nakedCandidates(3) can find (12) (23) (13)
        console.log("Solver: Finding naked candidates (" + int + ")")
        let hintString = ""
        let didSomething = false
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            // if (tiles[i].getColumn() != 8) continue
            if (tiles[i].getCandidateList().length === int){
                for (let z = 0; z < 3; z++) {
                // let z = 1
                // if (z === 1) {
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
                    // console.log(tiles[i])
                    let amountOfTilesForStrategy = 1
                    let aTileToRemoveCandidate = false
                    for (let q = 0; q < relatedTiles.length; q++) {
                        let haveCandidateInCommom = false
                        let haveExtraCandidate = false
                        for (let w = 0; w < relatedTiles[q].getCandidateList().length; w++) {
                            if (tiles[i].getCandidateList().includes(relatedTiles[q].getCandidateList()[w]))
                                haveCandidateInCommom = true
                            else
                                haveExtraCandidate = true
                        }
                        if (!haveExtraCandidate)
                            amountOfTilesForStrategy++
                        else if (haveCandidateInCommom && haveExtraCandidate) {
                            // console.log(tiles[i])
                            // console.log(relatedTiles[q])
                            aTileToRemoveCandidate = true
                        }
                    }
                    if (amountOfTilesForStrategy < int || !aTileToRemoveCandidate)
                        continue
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
                        if (!hint) {
                            for (let k = 0; k < relatedTiles.length; k++) {
                                let currentTile = relatedTiles[k]
                                if (!tile.includes(currentTile)) {
                                    for (let l = 0; l < tiles[i].getCandidateList().length; l++)
                                        if (currentTile.removeFromCandidateList(tiles[i].getCandidateList()[l]))
                                            didSomething = true
                                }
                            }
                        }
                        if (hintString == "") {
                            let string = "[" + (tiles[i].getRow() + 1) + "," + (tiles[i].getColumn() + 1) + "]"
                            for (let q = 0; q < tile.length; q++) {
                                if (q === tile.length - 1)
                                    string += " and "
                                else
                                    string += ", "
                                string += "[" + (tile[q].getRow() + 1) + "," + (tile[q].getColumn() + 1) + "]"
                            }
                            hintString = "Use Naked Candidates on tile [r,c] = " + string + "." + z
                        }
                    }
                }
            }
        }
        if (hintString == "")
            didSomething = false
        else
            didSomething = true
        console.log("Solver: Found naked candidates (" + int + ") = ", didSomething)
        return hintString
    }
    xWing(hint) {
        console.log(this.board)
        console.log("Solver: Finding X-Wings")
        let didSomething = false
        let rowPairs = []
        let colPairs = []

        let tiles = this.getInputTiles()
       
        // Find all of the pairs of tiles that have both row number an a candidate in common.
        for (let i=0; i<tiles.length; i++) {
            let curRow = tiles[i].getRow()
            let curCol = tiles[i].getColumn()
            let candidateList = tiles[i].getCandidateList()
            for (const candidate of candidateList) {
                let addToPairs = true
                // If another tile has a candidate in common with the current tile, and shares the same row.
                // They also need to be the only tiles in that row to have that candidate.
                for (let j=1; i+j<tiles.length; j++) {
                    if (tiles[i+j].getCandidateList().includes(candidate) && tiles[i+j].getRow() == curRow) {
                        let rowTiles = tiles[i].getRowTiles()
                        for (const tile of rowTiles) {
                            if (tile === tiles[i+j]) continue
                            if (tile.getCandidateList().includes(candidate)) {
                                addToPairs = false
                            }
                        }
                        if (addToPairs) rowPairs.push([curRow, curCol, tiles[i+j].getColumn(), candidate])
                    }
                }
                addToPairs = true
                for (let j=1; i+j<tiles.length; j++) {
                    if (tiles[i+j].getCandidateList().includes(candidate) && tiles[i+j].getColumn() == curCol) {
                        let colTiles = tiles[i].getColumnTiles()
                        for (const tile of colTiles) {
                            if (tile === tiles[i+j]) continue
                            if (tile.getCandidateList().includes(candidate)) {
                                addToPairs = false
                            }
                        }
                        if (addToPairs) colPairs.push([curCol, curRow, tiles[i+j].getRow(), candidate])
                    }
                }
            }
        }

        // Find four tiles that form a rectangle that share a candidate
        let size = this.board.length
        let rowRectangles = []
        let colRectangles = []

        if (rowPairs.length > 0) {
            for (const pair of rowPairs) {
                const [row, col1, col2, candidate] = pair
                for (let i=1; row+i<size; i++) {
                    let comparison = rowPairs.filter(pair => pair[0]==(row+i) && pair[1]==col1 && pair[2]==col2 && pair[3]==candidate)
                    if (comparison.length > 0) {
                        let colTiles = this.getColumnTiles(col1)
                        colTiles = colTiles.concat(this.getColumnTiles(col2))
                        // Check if the possible affected tiles in the columns have the candidate, otherwise the strategy doesn't change anything.
                        colTiles = colTiles.filter(tile => tile.getCandidateList().includes(candidate))
                        colTiles = colTiles.filter(tile => tile.getRow() != row)
                        colTiles = colTiles.filter(tile => tile.getRow() != (row+i))
                        if (colTiles.length>0) rowRectangles.push([row+i].concat(pair))
                    }
                }
            }
        }
        if (colPairs.length > 0) {
            for (const pair of colPairs) {
                const [col, row1, row2, candidate] = pair
                for (let i=1; col+i<size; i++) {
                    let comparison = colPairs.filter(pair => pair[0]==(col+i) && pair[1]==row1 && pair[2]==row2 && pair[3]==candidate)
                    if (comparison.length > 0) {
                        let rowTiles = this.getColumnTiles(row1)
                        rowTiles = rowTiles.concat(this.getColumnTiles(row2))
                        // Check if the possible affected tiles in the rows have the candidate, otherwise the strategy doesn't change anything.
                        rowTiles = rowTiles.filter(tile => tile.getCandidateList().includes(candidate))
                        rowTiles = rowTiles.filter(tile => tile.getRow() != col)
                        rowTiles = rowTiles.filter(tile => tile.getRow() != (col+i))
                        if (rowTiles.length>0) colRectangles.push([col+i].concat(pair))
                    }
                }
               // if (colRectangles.length > 0) break
            }
        }
        // Delete relevant candidates
        if (!hint && rowRectangles.length > 0) {
            for (const rectangle of rowRectangles) {
                let col1 = rectangle[2]
                let col2 = rectangle[3]

                for (const tile of tiles) {
                    if (tile.getColumn() == col1 || tile.getColumn() == col2) {
                        if (tile.getRow() == rectangle[0] || tile.getRow() == rectangle[1]) continue
                        if (tile.removeFromCandidateList(rectangle[4])) didSomething = true
                    }
                }

            }
        }
        if (!hint && colRectangles.length > 0) {
            for (const rectangle of colRectangles) {
                let row1 = rectangle[2]
                let row2 = rectangle[3]

                for (const tile of tiles) {
                    if (tile.getRow() == row1 || tile.getRow() == row2) {
                        if (tile.getColumn() == rectangle[0] || tile.getColumn() == rectangle[1]) continue
                        if (tile.removeFromCandidateList(rectangle[4])) didSomething = true
                    }
                }

            }
        }

        if (hint) {
            let msg = ""
            if (rowRectangles.length > 0) {
                msg = ("rows: " + rowRectangles[0][0] + " and " + rowRectangles[0][1] + ". You can use the x-wing strategy with the candidate: " + rowRectangles[0][4])
            } else if (colRectangles.length > 0) {
                msg = ("columns: " + colRectangles[0][0] + " and " + colRectangles[0][1] + ". You can use the x-wing strategy with the candidate: " + colRectangles[0][4])
            } else {
                return ""
            }
            return ("Try and look at the following " + msg)
        }

        console.log("Solver: Found X-Wings = ", didSomething)
        return didSomething
    }
    isArrayInSolutions(arr) {
        for (let k = 0; k < this.solutions.length; k++) {
            let equalSoFar = true
            if (this.solutions[k].length != arr.length) continue
            for (let i = 0; i < arr.length && equalSoFar; i++){
                for (let j = 0; j < arr.length && equalSoFar; j++){
                    if (this.solutions[k][i][j] != arr[i][j]) {
                        equalSoFar = false
                    }
                }
            }
            if (equalSoFar)
                return true
        }
        return false
    }
    boardValueToArray() {
        let arr = []
        for (let row = 0; row < this.board.length; row++){
            let innerArray = []
            for (let column = 0; column < this.board.length; column++){
                innerArray.push(this.board[row][column].getValue())
            }
            arr.push(innerArray)
        }
        return arr
    }
    bruteforce() {
        console.log("Solver: Starting bruteforce")
        let amountOfSolutionsToFind = 1
        // this.assignCandidateLists();
        let tiles = this.getInputTiles();

        if(this.checkBoard()){
            if (!this.isArrayInSolutions( this.boardValueToArray())) this.solutions.push(this.boardValueToArray());
        }
        if (this.solutions.length === amountOfSolutionsToFind)
            return;
        let i = 0;
        while (true) {
            if (i === -1) break;
            if (i === tiles.length)  {i--; continue}
            let shouldContinue = false
            do {
                if (!tiles[i].increaseValue()) {
                    i--;
                    shouldContinue = true
                    break;
                }
            } while (!tiles[i].validValue());
            if (shouldContinue)
                continue
            let validBoard = true // new bruteforce until line with "old bruteforce"
            for (let j = i + 1; j < tiles.length; j++) {
                if (tiles[j].getValue() === null) {
                    validBoard = false
                    break
                }
            }
            if (validBoard) {
            // if (this.checkBoard()) { // old bruteforce
                if (!this.isArrayInSolutions(this.boardValueToArray())){ 
                    this.solutions.push(this.boardValueToArray()); 
                    if (this.solutions.length === amountOfSolutionsToFind)
                        break;
                }
                i--;
            }
            i++;
        }
        console.log("Solver: Done bruteforcing")
    }
    randomValidBoard(size) {
        let tiles = this.getInputTiles();
        let i = 0;
        let tilesNums = []

        for (let j=0; j<tiles.length; j++) {
            let candidates = Array.from(Array(size).keys()).map(x => ++x)
            tilesNums[j] = candidates.sort(()=>Math.random() - 0.5)
            tiles[j].setIsTextfield(false)
        }

        while (true) {
            if (i === -1 || i === tiles.length) break;
            do {
                if (tilesNums[i].length == 0) {
                    tiles[i].setValue(0)
                    let candidates = Array.from(Array(size).keys()).map(x => ++x)
                    tilesNums[i] = candidates.sort(()=>Math.random() - 0.5)
                    i -= 2
                    break
                }
                tiles[i].setValue(tilesNums[i].pop())
            } while (!tiles[i].validValue())
            i++
        }
    }
    duplicateCanidates(line){
        const lineCandidateLists = line.map(tile => 
              tile.getCandidateList()
        ).flat();
        return this.findDuplicates(lineCandidateLists)

    }
    findDuplicates = (arr) => {
       return [...new Set(arr.filter((item, index) => index !== arr.indexOf(item)))]
    }
    getTilesInLineWithDuplicates(line,num){
        return line.filter(tile=> tile.getCandidateList().includes(num) && tile.getIsTextfield())

    }
    boxLineReduction(){
        console.log("Solver: Box/line reduction start")
        const board = this.board
        let didSomething = false
        for (let i =0; i<this.board.length; i++){
            const row = this.board[i]
            const column = board.map(_row =>_row[i])
            didSomething = this.lineReduction(row, "row") || this.lineReduction(column, "column")
        }
        return didSomething
    }
    reduceBoxCandidatesCondition(lineTile, boxTile, dup, lineArr, lineType){
        const isInSameLine = lineType === "column" ? lineTile.isInSameColumn(boxTile) : lineTile.isInSameRow(boxTile)
        return lineTile.getColumn() !== boxTile.getColumn() && lineTile.getRow() !== boxTile.getRow() && !isInSameLine && lineTile.isInSameBox(boxTile) && boxTile.getCandidateList().includes(dup) &&  !this.candidateHasDuplicatesOutsideBox(lineTile, lineArr)
    }
    lineReduction(line, lineType){
        let didSomething = false
        const duplicates = this.duplicateCanidates(line)
        duplicates.map(dup=>{
            const lineArr = this.getTilesInLineWithDuplicates(line,dup)
            lineArr.map(lineTile =>{
                lineTile.getBoxTiles().map(boxTile =>{
                    if (this.reduceBoxCandidatesCondition(lineTile, boxTile, dup, lineArr, lineType)) {
                        boxTile.removeFromCandidateList(dup)
                        didSomething = true
                    }
                })
            })

        })
        return didSomething
    }

    candidateHasDuplicatesOutsideBox(tile, line){
        let hasDuplicates = false
        line.map(item=>{
            if (!tile.isInSameBox(item)) hasDuplicates = true
        })
        return hasDuplicates
    }
    fillOneOptionTiles() {
        console.log("Solver: Finding single-candidates")
        let didSomething = false
        // Go through each input tile
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++) {
            // Check if the tile only has one candidate
            if (tiles[i].getCandidateList().length === 1) {
                // Remove value from the list, set the tile's value and status to non-textfield
                let value = tiles[i].getCandidateList().pop()
                tiles[i].setValue(value)
                tiles[i].setIsTextfield(false)
                // The value is also removed from the tile's relatedtile's candidate lists
                tiles[i].removeCandidateFromRelatedTiles(value)
                didSomething = true
            }
        }
        // Signals whether the method changed the board in any way.
        console.log("Solver: Found single-candidates = ", didSomething)
        return didSomething
    }
    assignCandidateLists() {
        console.log("Solver: Assigning candidates")
        // Go through each input tile
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            let relatedTiles = tiles[i].getRelatedTiles()
            // Fill the potential candidate list with all of the possible values
            let candidateList = []
            for (let j = 0; j < board.length; j++)
                candidateList.push(j + 1)
            // Go through each of the tile's related tiles and remove their values from the candidate list
            for (let j = 0; j < relatedTiles.length; j++) {
                let value = relatedTiles[j].getValue()
                if (candidateList.includes(value)) {
                    candidateList.splice(candidateList.indexOf(value),1)
                }
            }
        // Assign the finished list to the tile
        tiles[i].setCandidateList(candidateList)
        }
        console.log("Solver: Assigned candidates")
    }
    pointingRemoval(hint) {
        console.log("Solver: Pointing removal start")
        let didSomething = false
        let tiles = this.getInputTiles()
        let size = this.board.length
        let boxes = []
        let deleteCandidateRows = []
        let deleteCandidateCols = []

        // Fill boxes array with each box' tiles
        for (const tile of tiles) {
            let skipTile = false
            let box = tile.getBoxTiles()
            box.push(tile)

            if (boxes.length == 0) {
                boxes.push(box)
            } else {
                for (let boxI=0; boxI<boxes.length; boxI++) {
                    if (boxes[boxI].includes(tile)) {
                        skipTile = true
                        break
                    }
                }
                if (!skipTile) boxes.push(box)
                else continue
            }
        }
        // For every box
        for (let boxI=0; boxI<boxes.length; boxI++) {
            // For every candidate
            for (const candidate of Array.from(Array(size).keys()).map(x => ++x)) {
                // Same row pairs
                let rowPartner = null
                for (const tile of boxes[boxI]) {
                    if (tile.getCandidateList().length == 0) continue
                    if (rowPartner == null && tile.getCandidateList().includes(candidate)) {
                        rowPartner = tile
                    }
                    if (rowPartner != null && tile.getCandidateList().includes(candidate) && tile.getRow() != rowPartner.getRow()) {
                       //console.log(structuredClone(boxI), structuredClone(tile), structuredClone(rowPartner), structuredClone(candidate))
                        rowPartner = null
                        break
                    }   
                }
                if (rowPartner != null) {
                    // Check if any of the tile in the pointing pairs' row, but outside the box, has the candidate.
                    let rowTiles = rowPartner.getRowTiles().filter(tile => !rowPartner.getBoxTiles().includes(tile))
                    rowTiles = rowTiles.filter(tile => tile.getCandidateList().includes(candidate))
                    if (rowTiles.length > 0) deleteCandidateRows.push([candidate, rowPartner])
                }

                // Same column pairs
                let colPartner = null
                for (const tile of boxes[boxI]) {
                    if (tile.getCandidateList().length == 0) continue
                    if (colPartner == null && tile.getCandidateList().includes(candidate)) {
                        colPartner = tile
                    }
                    if (colPartner != null && tile.getCandidateList().includes(candidate) && tile.getColumn() != colPartner.getColumn()) {
                        colPartner = null
                        break
                    }   
                }
                if (colPartner != null) {
                    // Check if any of the tile in the pointing pairs' column, but outside the box, has the candidate.
                    let colTiles = colPartner.getColumnTiles().filter(tile => !colPartner.getBoxTiles().includes(tile))
                    colTiles = colTiles.filter(tile => tile.getCandidateList().includes(candidate))
                    if (colTiles.length > 0) deleteCandidateCols.push([candidate, colPartner])
                }
            }
        }
        // Remove candidates
        if (!hint && deleteCandidateRows.length > 0) {
            for (const toDelete of deleteCandidateRows) {
                let candidate = toDelete[0]
                let referenceTile =  toDelete[1]
                let box = referenceTile.getBoxTiles()
                let row = referenceTile.getRowTiles()
                for (const tile of row) {
                    if (!(box.includes(tile))) {
                        if (tile.removeFromCandidateList(candidate)) didSomething = true
                    }
                }
            }
        }
        if (!hint && deleteCandidateCols.length > 0) {
            for (const toDelete of deleteCandidateCols) {
                let candidate = toDelete[0]
                let referenceTile =  toDelete[1]
                let box = referenceTile.getBoxTiles()
                let col = referenceTile.getColumnTiles()
                for (const tile of col) {
                    if (!(box.includes(tile))) {
                        if (tile.removeFromCandidateList(candidate)) didSomething = true
                    }
                }
            }
        }
        console.log(hint)
        if (hint) {
            let msg = ""
            if (deleteCandidateRows.length > 0) {
                msg = ((deleteCandidateRows[0][1].getColumn()+1) + "," + (deleteCandidateRows[0][1].getRow()+1) + ") and use pointing pairs with the candidate " + deleteCandidateRows[0][0])
            } else if (deleteCandidateCols.length > 0) {
                msg = ((deleteCandidateCols[0][1].getColumn()+1) + "," + (deleteCandidateCols[0][1].getRow()+1) + ") and use pointing pairs with the candidate " + deleteCandidateCols[0][0])
            } else {
                return ""
            }
            return ("Try looking at the tile at (" + msg)
        }
        //console.log(deleteCandidateRows)
        //console.log(deleteCandidateCols)
        //console.log(structuredClone(tiles))
        console.log("Solver: Pointing removal end = ", didSomething)
        return didSomething
    }
    getBoard(){
        return this.board;
    }
    getSolutions() {
        return this.solutions;
    }
    solve(hint) {
        // this.assignCandidateLists()
        while (true) {
            let hintString
			// hintString = this.fillOneOptionTiles()
			// if (hint && hintString != "")
            //     return hintString
            // else if (!hint && hintString != "")
            //     continue


            hintString = this.hiddenSingles(hint)
			if (hint && hintString != "")
                return hintString
            else if (!hint && hintString != "")
                continue
            let shouldContinue = false
            for (let i = 2; i <= this.board.length / 2; i++) {
                hintString = this.nakedCandidates(i, hint)
                if (hint && hintString != "")
                    return hintString
                else if (!hint && hintString != "") {
                    shouldContinue = true
                    break
                }
            }
            if (shouldContinue)
                continue


            //     if (this.nakedCandidates(i)) {
            //         shouldContinue = true
            //         break
            //     }
            // }
            // hintString = this.nakedCandidates(3, hint)
			// if (hint && hintString != "")
            //     return hintString
            // else if (!hint && hintString != "")
            //     continue
            // if (this.hiddenSingles())
            //     continue
            // if (this.pointingRemoval())
            //     continue
            // if (this.boxLineReduction())
            //     continue
			// let shouldContinue = false
			// for (let i = 2; i <= this.board.length / 2; i++) {
			// 	if (this.nakedCandidates(i)) {
			// 		shouldContinue = true
			// 		break
			// 	}
			// }
			// if (shouldContinue)
			// 	continue
			// if (this.xWing())
			// 	continue
			break
		}
		if (!hint)
            this.bruteforce()
        else
            return "None of the implemented strategies are applicaple."
    }
}
exports.Board = Board;
