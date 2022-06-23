/*
This file describe the class Board
It contains various methods that manipulates directly manipulates the logical sudoku board, and indirectly the GUI sudoku board.
It also contains the solve and hint controller.
Written by everyone in the group. The bigger/complex/non-trivial methods has specific names for who made them.
*/

const {Tile} = require("./Tile.js")
const { getTileColumnName, getTileRowName} = require("./helpers/rowAndColumnNames")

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
        // Input: the user choosen board difficulty and size
        // Fills the board attribute with a sudoku board the player then can solve.
        // Written by Mathias and Gustav

        let size = parseInt(sizeP.valueOf())
        this.board = Array.from(Array(size), _ => Array(size).fill(0))
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                this.board[r][c] = new Tile(r, c, null, "", true, size);
            }
        }
        this.generateRelatedTiles();
        this.randomValidBoard(size)
        
        
        let vBoard = Array.from(Array(size), _ => Array(size).fill(0))
        let tBoard = Array.from(Array(size), _ => Array(size).fill(0))

        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) { 
                vBoard[i][j] = this.board[i][j].value
                tBoard[i][j] = this.board[i][j].isTextfield
            }
        }
        
        const difficulties = new Map();
        difficulties.set("hard", parseInt((23*size*size)/81))
        difficulties.set("medium", parseInt((28*size*size)/81))
        difficulties.set("easy", parseInt((33*size*size)/81))
    
        const numbers = [...Array(size*size).keys()].sort((a, b) => 0.5 - Math.random());

        let count = 0
        let numbersRemoved = 0;
        let numbersToRemove = size*size-difficulties.get(difficulty); 

        for(let i = 0; i < numbers.length; i++){

            if(numbersRemoved === numbersToRemove) break

            let r = Math.floor(numbers[i] / size)
            let c = numbers[i] % size

            this.board[r][c].setValue(0);
            this.board[r][c].setIsTextfield(true)

            if(size > 9) {
                numbersRemoved++
                continue
            }
            this.solutions.splice()
            this.assignCandidateLists()
            this.solve(2)
            if(this.solutions.length > 1){

                console.log("More: ")
                for (let i = 0; i < size; i++) {
                    for (let j = 0; j < size; j++) { 
                        this.board[i][j].value = vBoard[i][j]
                        this.board[i][j].isTextfield = tBoard[i][j]
                    }
                }

            } else{
                console.log("One: ")
                numbersRemoved++

                vBoard[r][c] = 0
                tBoard[r][c] = true
                
                for (let i = 0; i < size; i++) {
                    for (let j = 0; j < size; j++) { 
                        this.board[i][j].value = vBoard[i][j]
                        this.board[i][j].isTextfield = tBoard[i][j]
                    }
                } 
            }
            
            //console.log(numbers[i] + ": " + c +"," + r + " = " + this.board[r][c].value)

            //console.log("count: " + count++)

            //console.log(Object.assign({}, this.solutions));
         
            //console.log("Numbers left: " + (size * size - numbersRemoved) + "/" + size*size)

            //if(numbersRemoved === numbersToRemove) break
        }
        for (let r = 0; r < size; r++) {
            for (let c = 0; c < size; c++) {
                this.board[r][c].setCandidateList([])
            }
        }
        
    }
    getInputTiles() {
        // Returns a list of the tile objects that the user can write in
        // Written by Peter and Gustav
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
        // Goes through each tile objects in the board and assigns their tile.relatedTiles attribute.
        // Written Peter and Gustav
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
        // Returns true if all tile has a valid value, false otherwise
        // Written by Gustav
        const board = this.board;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (!board[r][c].validValue()) return false;
            }
        }
        return true;
    }
    getInvalidUserInputs() {
        // Returns a list of tiles that have an incorrect value, compared to the solution.
        // Written by Abdulrahman
        const board = this.board;
        let invalidUserInputs = []
        if(this.solutions.length){
            for (let r = 0; r < board.length; r++) {
                for (let c = 0; c < board.length; c++) {
                    if (!board[r][c].value) continue
                    if(board[r][c].value !== this.solutions[0][r][c]) invalidUserInputs.push(board[r][c])
                }
            }
            return invalidUserInputs
        }else return 
    }
    validateCandidateLists() {
        // Returns a list of tiles that have has a candidate list that does not contain the correct value, compared to the solution.
        // Written by Peter
        const board = this.board
        let invalidUserInputs = []
        if (this.solutions.length) {
            for (let r = 0; r < board.length; r++) {
                for (let c = 0; c < board.length; c++) {
                    let cList = board[r][c].getCandidateList()
                    if (!board[r][c].value && cList.length > 0 && !cList.includes(this.solutions[0][r][c]))
                        invalidUserInputs.push(board[r][c])
                }
            }
            return invalidUserInputs
        } else
            return
    }
    getRowTiles(int) {
        // Input: a row number (0-index)
        // Output: List of all tiles in that row
        // Written by Peter
        return this.board[int]
    }
    getColumnTiles(int) {
        // Input: a column number (0-index)
        // Output: List of all tiles in that column
        // Written by Peter
        let arr = []
        for (let i = 0; i < this.board.length; i++) {
            arr.push(this.board[i][int])
        }
        return arr
    }
    getBoxTiles(int) {
        // Input: a box number (0-index)
        // Output: List of all tiles in that box
        // Written by Peter
        let a = Math.floor((Math.sqrt(this.board.length) * int) / this.board.length) * Math.sqrt(this.board.length)
        let b = (Math.sqrt(this.board.length) * int) % this.board.length
        let arr = [this.board[a][b]]
        let arr2 = this.board[a][b].getBoxTiles()
        arr = arr.concat(arr2)
        return arr
    }
    hiddenSingles(hint) {
        // Input: a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies the "Hidden Singles" strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Peter
        console.log("Solver: Finding hidden singles")
        let didSomething = false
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
                        if (hint) {
                            let rowColumnBoxString = ""
                            if (z === 0) 
                                rowColumnBoxString = "row " + getTileRowName(tiles[tileIndexWithCandidate])
                            else if (z === 1)
                                rowColumnBoxString = "column " + getTileColumnName(tiles[tileIndexWithCandidate])
                            else if (z === 2)
                                rowColumnBoxString = "box " + (rowColumnBoxIndex + 1)
                            return "Use Hidden Singles on " + rowColumnBoxString + "<br> Learn more at sudokuwiki.org/Getting_Started"
                        } else {
                            tiles[tileIndexWithCandidate].setValue(candidate)
                            tiles[tileIndexWithCandidate].setCandidateList([])
                            tiles[tileIndexWithCandidate].removeCandidateFromRelatedTiles(candidate)
                            tiles[tileIndexWithCandidate].setIsTextfield(false)
                            didSomething = true
                        }
                    }
                }
            }
        }
        console.log("Solver: Found hidden singles = ", didSomething)
        return didSomething
    }
    combinationUtil(arr,data,start,end,index,r,out){
        // Input: arr is an array of unique integers; data is an array of temporary found combinations; start, end, index and r are integers used to control for loops and nested function calls; out is an array of found combinations; 
        // Written by Mathias
        if(index == r){
            let temp = []
            for(let j=0; j<r; j++){
                temp.push(data[j])
            }
            out.push(temp)
        }
    
        for(let i=start; i<=end && end-i+1 >= r-index; i++){
            data[index] = arr[i]
            this.combinationUtil(arr, data, i+1, end, index+1,r,out)
        }
        
    }
    makeCombinations(arr,r){
        // Input: An array of unique integers and an int determing amount of digigts used to make combinations.
        // Output: An array with all found combination without replacement 
        // Written by Mathias
        let out = []
        let data = new Array(r)
        const n = (arr.length - 1)
        this.combinationUtil(arr, data, 0, n, 0, r, out)
        return out
    }
    hiddenCandidates(hint){
        // Input: a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies the "Hidden pairs/triples/..." strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Mathias
        const found = []
        let rcb = []
        const size = this.board.length

        for(let limit = 2; limit < size/2; limit++){
            for(let j = 0; j<3; j++){
                for(let index = 0; index < size; index++){

                    let counts = []
                    let possibleHidden  = []
                    rcb = [this.getRowTiles(index), this.getColumnTiles(index), this.getBoxTiles(index)]

                    let tiles = rcb[j].map(tile => tile.getCandidateList()) 
                    
                    tiles.flat().forEach(candidate => counts[candidate] = (counts[candidate] || 0) + 1)
                
                    for(let i in counts){
                        if(counts[i] > limit) continue
                        possibleHidden.push(parseInt(i))
                    }

                    if(possibleHidden.length < limit) continue
                    this.makeCombinations(possibleHidden, limit).forEach(combination => {

                        let count = 0
                        let hiddenTiles = []
                        for(let tile in tiles){
                            if(!combination.some(elem => tiles[tile].includes(elem))) continue
                            hiddenTiles.push(parseInt(tile))
                            count++
                        }        

                        if(count != limit) return
                        if(hiddenTiles.every(tile => tiles[tile].every(candidate => combination.includes(candidate)))) return
                        found.push([combination, hiddenTiles, [j,index]])
                    })
                }
            }
        }

        let msg = ""
        if(found.length != 0) {
            msg = "There are " + found[0][0].length + " hidden candidates in " + 
            [
                "row " + getTileRowName(found[0][2][1],size),
                "column " + getTileColumnName(found[0][2][1],size),
                "box " + (found[0][2][1] + 1)
            ][found[0][2][0]] + " Learn more at sudokuwiki.org/Hidden_Candidates"
            

            if(!hint)
            found.forEach(hidden => {
                let index = hidden[2][1]
                rcb = [this.getRowTiles(index), this.getColumnTiles(index), this.getBoxTiles(index)]
                hidden[1].forEach(tile => rcb[hidden[2][0]][tile].keepOnlyCandidateList(hidden[0]))
            })
        }

        console.log("Solver: Found hidden candidates = ", found.length != 0)
        return msg

    }
    nakedCandidates(int, hint) {
        // Input: an int describing which naked candidates should be used (pairs, triples, etc.), and a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies one of the "Naked pairs/triples/..." strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Mathias and Peter
        console.log("Solver: Finding naked candidates (" + int + ")")
        let didSomething = false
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
                        if (hint) {
                            let string = "" + getTileRowName(tiles[i]) + getTileColumnName(tiles[i])
                            for (let q = 0; q < tile.length; q++) {
                                if (q === tile.length - 1)
                                    string += " and "
                                else
                                    string += ", "
                                string += "" + getTileRowName(tile[q]) + getTileColumnName(tile[q])
                            }
                            return "Use Naked Candidates on tiles " + string + ".<br> Learn more at sudokuwiki.org/Naked_Candidates"
                        } else {
                            for (let k = 0; k < relatedTiles.length; k++) {
                                let currentTile = relatedTiles[k]
                                if (!tile.includes(currentTile)) {
                                    for (let l = 0; l < tiles[i].getCandidateList().length; l++) {
                                        currentTile.removeFromCandidateList(tiles[i].getCandidateList()[l])
                                        didSomething = true
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        console.log("Solver: Found naked candidates (" + int + ") = ", didSomething)
        return didSomething
    }
    xWing(hint) {
        // Input: a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies the "X-Wing" strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Gustav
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
                        rowTiles = rowTiles.filter(tile => tile.getColumn() != col)
                        rowTiles = rowTiles.filter(tile => tile.getColumn() != (col+i))
                        if (rowTiles.length>0) colRectangles.push([col+i].concat(pair))
                    }
                }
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
                msg = ("rows: " + getTileRowName(rowRectangles[0][0]) + " and " + getTileRowName(rowRectangles[0][1]) + ". You can use the x-wing strategy with the candidate: " + rowRectangles[0][4])
            } else if (colRectangles.length > 0) {
                msg = ("columns: " + getTileColumnName(colRectangles[0][0]) + " and " + getTileColumnName(colRectangles[0][1]) + ". You can use the x-wing strategy with the candidate: " + colRectangles[0][4])
            } else {
                return ""
            }
            return ("Try and look at the following " + msg + "<br>Learn more at sudokuwiki.org/X_Wing_Strategy")
        }

        console.log("Solver: Found X-Wings = ", didSomething)
        return didSomething
    }
    isArrayInSolutions(arr) {
        // Input: a solved sudoku board as a 2D array of integers
        // Output: true if the passed solution is already saved in the board.solutions array attribute, false otherwise.
        // Written by Mathias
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
        // Converts the board.board 2D array of tiles to a 2D array of integers
        // Written by Mathias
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
    bruteforce(amountOfSolutionsToFind) {
        // Input: the desired amount of solutions the method should find
        // Output: manipulates the board.board attribute so that it is solved. The solution is saved in the board.solution attribute. If there's multiple solutions the desired amount is saved.
        // Written by Mathias, Peter and Gustav
        console.log("Solver: Starting bruteforce")
        this.solutions = []
        if (!amountOfSolutionsToFind) amountOfSolutionsToFind = 1
        if (!this.initialBoardValidation())
            return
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
            if (validBoard && this.checkBoard()) {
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
        // Input: the user chossen size for the board
        // Output: Manipulates the tile objects in the board array so that they all have a valid value and together form a solved sudoku board.
        // Written by Gustav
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
        // Input: Tile[]
        // Output: number[]
        // Takes a line (row or columen) and returns the an array of tiles that containes the same candidates
        // Written by Abdulrahman
        const lineCandidateLists = line.map(tile => 
              tile.getCandidateList()
        ).flat();
        return this.findDuplicates(lineCandidateLists)

    }
    findDuplicates = (arr) => {
        // Input: number[]
        // Output: number[]
        // returns an array of duplicate candidates 
        // Written by Abdulrahman
       return [...new Set(arr.filter((item, index) => index !== arr.indexOf(item)))]
    }
    getTilesInLineWithDuplicates(line,num){
        // Input: Tile[], number
        // Output: Tile[]
        // Written by Abdulrahman
        return line.filter(tile=> tile.getCandidateList().includes(num) && tile.getIsTextfield())

    }
    boxLineReduction(isHintMode){
        // Input: boolean
        // Non-hint mode: Applies the "Box/line reduction" strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Abdulrahman
        console.log("Solver: Box/line reduction start")
        const board = this.board
        let result = null
        // console.log(board)
        for (let i =0; i<this.board.length; i++){
            const row = this.board[i]
            const column = board.map(_row =>_row[i])
            result = this.lineReduction(column, "column", isHintMode) || this.lineReduction(row, "row", isHintMode)
        }
        console.log("Solver: Box/line reduction end", result)
        return result
    }
    reduceBoxCandidatesCondition(lineTile, boxTile, dup, lineArr, lineType){
        // is box/line reduction strategy fulfilled
        // Written by Abdulrahman
        const isInSameLine = lineType === "column" ? lineTile.isInSameColumn(boxTile) : lineTile.isInSameRow(boxTile)
        return lineTile.getColumn() !== boxTile.getColumn() && lineTile.getRow() !== boxTile.getRow() && !isInSameLine && lineTile.isInSameBox(boxTile) && boxTile.getCandidateList().includes(dup) &&  !this.candidateHasDuplicatesOutsideBox(lineTile, lineArr)
    }
    lineReduction(line, lineType, isHintMode){
        // implement box/line reduction for a given line
        // Written by Abdulrahman
        let didSomething = false
        let result = ""
        const duplicates = this.duplicateCanidates(line)
        duplicates.map(dup=>{
            const lineArr = this.getTilesInLineWithDuplicates(line,dup)
            lineArr.map(lineTile =>{
                lineTile.getBoxTiles().map(boxTile =>{
                    if (this.reduceBoxCandidatesCondition(lineTile, boxTile, dup, lineArr, lineType)) {
                        if (isHintMode)
                            result = `Try using Box/line reduction at ${lineTile.getRow()}, ${lineTile.getColumn()}` + "<br> Learn more at sudokuwiki.org/Intersection_Removal"
                        else {
                            boxTile.removeFromCandidateList(dup)
                            didSomething = true
                        }
                    }
                })
            })
        })
        if (isHintMode) return result
        else return didSomething
    }
    candidateHasDuplicatesOutsideBox(tile, line){
        // Is tile has duplicate candidate with another rile out side the box
        // Written by Abdulrahman
        let hasDuplicates = false
        line.map(item=>{
            if (!tile.isInSameBox(item)) hasDuplicates = true
        })
        return hasDuplicates
    }
    singleCandidates(hint) {
        // Input: a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies the "single candidates." strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Gustav
        console.log("Solver: Finding single-candidates")
        let didSomething = false
        // Go through each input tile
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++) {
            // Check if the tile only has one candidate
            if (tiles[i].getCandidateList().length === 1) {
                if (!hint) {
                    // Remove value from the list, set the tile's value and status to non-textfield
                    let value = tiles[i].getCandidateList().pop()
                    tiles[i].setValue(value)
                    tiles[i].setIsTextfield(false)
                    // The value is also removed from the tile's relatedtile's candidate lists
                    tiles[i].removeCandidateFromRelatedTiles(value)
                    didSomething = true
                } else {
                    return "Try using Single Candidate on tile " + getTileRowName(tiles[i]) + getTileColumnName(tiles[i]) + "."
                }
            }
        }
        if (hint) return ""
        // Signals whether the method changed the board in any way.
        console.log("Solver: Found single-candidates = ", didSomething)
        return didSomething
    }
    assignCandidateLists() {
        // Goes through each tile and assigns their tile.candidates attribute
        // Written by Peter
        console.log("Solver: Assigning candidates")
        // Go through each input tile
        const board = this.board
        let tiles = this.getInputTiles()
        for (let i = 0; i < tiles.length; i++){
            // Assign candidate list for this tile
            tiles[i].assignCandidateList()
        }
        console.log("Solver: Assigned candidates")
    }
    pointingRemoval(hint) {
        // Input: a boolean stating if the method is in hint-mode or not
        // Non-hint mode: Applies the "Pointing pairs/triples/..." strategy to the board. A boolean is returned that tells if the strategy manipulated the board or not.
        // Hint mode: Uses the strategy, but doesn't manipulate the board. Returns a string that contains a hint for using the strategy.
        // Written by Gustav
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
        if (hint) {
            let msg = ""
            if (deleteCandidateRows.length > 0) {
                msg = (getTileRowName(deleteCandidateRows[0][1]) + getTileColumnName(deleteCandidateRows[0][1]) + " and use pointing pairs with the candidate " + deleteCandidateRows[0][0])
            } else if (deleteCandidateCols.length > 0) {
                msg = (getTileRowName(deleteCandidateCols[0][1]) + getTileColumnName(deleteCandidateCols[0][1]) + " and use pointing pairs with the candidate " + deleteCandidateCols[0][0])
            } else {
                return ""
            }
            return ("Try looking at tile " + msg + "<br>Learn more at sudokuwiki.org/Intersection_Removal")
        }
        console.log("Solver: Pointing removal end = ", didSomething)
        return didSomething
    }
    getBoard(){
        return this.board;
    }
    getSolutions() {
        return this.solutions;
    }
    copyBoard() {
        // Returns a copy of the current board, which you can change without changing the original one
        // Written by Peter
		let b = this.board
		let newBoard = new Board()
		newBoard.board = []
		for (let r = 0; r < this.board.length; r++) {
			let innerBoard = []
			for (let c = 0; c < this.board.length; c++) {
				let value = b[r][c].getValue()
				let tile = new Tile(r, c, value, "", value === null || value === 0? true : false, b[r][c].boardSize)
                tile.setUserValue(b[r][c].getUserValue())
				let candidateList = []
				for (let i = 0; i < b[r][c].getCandidateList().length; i++) {
					candidateList.push(b[r][c].getCandidateList()[i])
				}
				tile.setCandidateList(candidateList)
				innerBoard.push(tile)
			}
			newBoard.board.push(innerBoard)
		}
		newBoard.generateRelatedTiles()
		return newBoard
	}
    assignUnassignedCandidateLists() {
        // Assigns candidate lists for all input tiles that do not already have one
        // Written by Peter
        let inputTiles = this.getInputTiles()
        for (let i = 0; i < inputTiles.length; i++) {
            if (inputTiles[i].getCandidateList().length === 0) {
                inputTiles[i].assignCandidateList()
            }
        }
    }
    solve(amountOfSolutionsToFind) {
        // Input: the desired amount of solution that should be found
        // Calls on all of the solver methods. If a method manipulated the board the loop starts over so a previous method can have another try at the updated board.

        if (!amountOfSolutionsToFind) amountOfSolutionsToFind = 1
       
        while (true) {
			if (this.singleCandidates()) 
				continue
            if (this.boxLineReduction())
                continue
            if (this.hiddenSingles())
                continue
            if (this.pointingRemoval())
                continue
			let shouldContinue = false
			for (let i = 2; i <= this.board.length / 2; i++) {
				if (this.nakedCandidates(i)) {
					shouldContinue = true
					break
				}
			}
			if (shouldContinue)
				continue
            if (this.hiddenCandidates())
                continue
			if (this.xWing())
				continue
			break
		}
       
		this.bruteforce(amountOfSolutionsToFind)
    }
    getHint() {
        // Calls on all the solvers, but in their hint mode.
        // Output: a string containing the first found hint.
        let result = ""
        let chooser = 0
        do {
            ++chooser
            switch (chooser) {
                case 1:
                    result = this.singleCandidates(true)
                    break
                case 2:
                    result = this.hiddenSingles(true)
                    break
                case 3:
                    for (let i = 2; i <= this.board.length / 2; i++) {
                        result = this.nakedCandidates(i, true)
                        if (result != "") break
                    }
                    break
                case 4:
                    result = this.hiddenCandidates(true)
                    break
                case 5:
                    result = this.pointingRemoval(true)
                    break
                case 6:
                    result = this.boxLineReduction(true)
                    break
                case 7:
                    result = this.xWing(true)
                    break
                default:
                    result = "No strategy could be used."
            }
        } while (result == "")
        return result
    }
}
exports.Board = Board;
