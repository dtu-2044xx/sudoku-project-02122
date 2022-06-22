const { systemPreferences } = require("electron");
const { Board } = require("./Board");
const { getTileRowName } = require("./helpers/rowAndColumnNames");
const { Tile } = require("./Tile");

describe("Board", () => {
    it("setBoard(): should set a given board as its own.", () => {
        const boardObj = new Board();
        var board = 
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
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                board[r][c] = new Tile(r, c, null, "", true, board.length);
            }
        }
        boardObj.setBoard(board);
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                expect(boardObj.getBoard()[r][c].getValue()).toBe(null)
            }
        }
    });
    it("generateBoard(): should not try to create unique solution if board size is over 9.", () => {
        const boardObj = new Board()
        boardObj.generateBoard("easy", 16)
        expect(boardObj.getSolutions() > 1)

    })
    it("getRelatedTiles(): should gives the board's tiles their list of related tiles.", () => {
        const boardObj = new Board();
        var UpL =  new Tile(0, 0, 7, "", true, 2);
        var UpR =  new Tile(0, 1, 6, "", true, 2);
        var DownL =  new Tile(1, 0, 4, "", true, 2);
        var DownR =  new Tile(1, 1, 1, "", true, 2);
        var board = 
        [
          [UpL, UpR],
          [DownL, DownR]
        ];
        boardObj.setBoard(board);
        boardObj.generateRelatedTiles();
        expect(boardObj.getBoard()[0][0].getRelatedTiles()).toMatchObject([UpR,DownL,DownR])
        expect(boardObj.getBoard()[0][1].getRelatedTiles()).toMatchObject([UpL,DownL,DownR])
        expect(boardObj.getBoard()[1][0].getRelatedTiles()).toMatchObject([UpL,UpR,DownR])
        expect(boardObj.getBoard()[1][1].getRelatedTiles()).toMatchObject([UpL,UpR,DownL])
    });
    it("checkBoard(): should assert whether a filled out sudoku board is valid or not.", () => {
        const boardObj = new Board();
        var board = 
        [
          [7, 6, 3, 1, 5, 8, 4, 2, 9],
          [4, 1, 5, 9, 2, 6, 3, 7, 8],
          [9, 2, 8, 3, 4, 7, 5, 6, 1],
          [6, 7, 2, 5, 1, 3, 9, 8, 4],
          [8, 3, 1, 6, 9, 4, 2, 5, 7],
          [5, 4, 9, 8, 7, 2, 6, 1, 3],
          [1, 5, 7, 4, 6, 9, 8, 3, 2],
          [3, 9, 6, 2, 8, 1, 7, 4, 5],
          [2, 8, 4, 7, 3, 5, 1, 9, 6]
        ];
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                board[r][c] = new Tile(r, c, board[r][c], "", false, board.length);
            }
        }
        boardObj.setBoard(board);
        boardObj.generateRelatedTiles();
        expect(boardObj.checkBoard()).toBeTruthy();
    });
    it("randomValidBoard(): should create a random valid board.", () => {
        const boardObj = new Board();
        var board = 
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
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                board[r][c] = new Tile(r, c, null, "", true, board.length);
            }
        }
        boardObj.setBoard(board);
        boardObj.generateRelatedTiles();
        boardObj.randomValidBoard(board.length);
        expect(boardObj.checkBoard()).toBeTruthy();
    });
    it("generateBoard(): should remove a certain amount of numbers from a filled out board.", () => {
        var boardObj = new Board();
        boardObj.generateBoard("easy", 9);
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null || board[r][c].getValue() == 0) nullCount++
            }
        }
        expect(nullCount).toBe(board.length*board.length-33);
        boardObj = new Board();
        boardObj.generateBoard("medium", 9);
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null || board[r][c].getValue() == 0) nullCount++
            }
        }
        expect(nullCount).toBe(board.length*board.length-28);
        boardObj = new Board();
        boardObj.generateBoard("hard", 9);
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null || board[r][c].getValue() == 0) nullCount++
            }
        }
        expect(nullCount).toBeLessThanOrEqual(board.length*board.length-23);
    });
    it("getInputTiles(): should return all tiles that the user can change.", () => {
        var boardObj = new Board();
        boardObj.generateBoard("easy", 9);
        var board = boardObj.getBoard();
        var inputTilesOutput = boardObj.getInputTiles();
        expect(inputTilesOutput.length).toBeGreaterThanOrEqual(board.length*board.length-33);
        inputTilesOutput.forEach(tile => expect(tile.getIsTextfield()).toBeTruthy());
    });
    it("constructor(): should initialize the board and solution variables to an empty list", () => {
        var boardObj = new Board();
        expect(boardObj.getBoard().length).toBe(0);
        expect(boardObj.getSolutions().length).toBe(0);
    });
    it("isArrayInSolutions() should return whether or not the array is in solutions", () => {
        const board = new Board()
        let solution = 
            [
            [5, 3, 4, 6, 7, 8, 9, 1, 2],
            [6, 7, 2, 1, 9, 5, 3, 4, 8],
            [1, 9, 8, 3, 4, 2, 5, 6, 7],
            [8, 5, 9, 7, 6, 1, 4, 2, 3],
            [4, 2, 6, 8, 5, 3, 7, 9, 1],
            [7, 1, 3, 9, 2, 4, 8, 5, 6],
            [9, 6, 1, 5, 3, 7, 2, 8, 4],
            [2, 8, 7, 4, 1, 9, 6, 3, 5],
            [3, 4, 5, 2, 8, 6, 1, 7, 9]
            ]
        let sol = 
            [
                [5, 3, 4, 6, 7, 8, 9, 1, 2],
                [6, 7, 2, 1, 9, 5, 3, 4, 8],
                [1, 9, 8, 3, 4, 2, 5, 6, 7],
                [8, 5, 9, 7, 6, 1, 4, 2, 3],
                [4, 2, 6, 8, 5, 3, 7, 9, 1],
                [7, 1, 3, 9, 2, 4, 8, 5, 6],
                [9, 6, 1, 5, 3, 7, 2, 8, 4],
                [2, 8, 7, 4, 1, 9, 6, 3, 5],
                [3, 4, 5, 2, 8, 6, 1, 7, 9]
            ]
        board.solutions.push(solution)
        expect(board.isArrayInSolutions(sol)).toBeTruthy()
        sol[3][3] = 1
        expect(board.isArrayInSolutions(sol)).toBeFalsy()
        sol = [
            [5, 3, 4, 6],
            [6, 7, 2, 1],
            [1, 9, 8, 3],
            [8, 5, 9, 7]
        ]
        expect(board.isArrayInSolutions(sol)).toBeFalsy()

    })
        
    it("bruteforce(): should find a solution to a board, by trying all possible combinations, with backtracking.", () => {
        // Bruteforce an unsolved board.
        const boardObj = new Board();
        var board = 
        [
          [5, 3, 0, 0, 7, 0, 0, 0, 0],
          [6, 0, 0, 1, 9, 5, 0, 0, 0],
          [0, 9, 8, 0, 0, 0, 0, 6, 0],
          [8, 0, 0, 0, 6, 0, 0, 0, 3],
          [4, 0, 0, 8, 0, 3, 0, 0, 1],
          [7, 0, 0, 0, 2, 0, 0, 0, 6],
          [0, 6, 0, 0, 0, 0, 2, 8, 0],
          [0, 0, 0, 4, 1, 9, 0, 0, 5],
          [0, 0, 0, 0, 8, 0, 0, 7, 9]
        ];
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c] == 0) {
                    board[r][c] = new Tile(r, c, null, "", true, board.length);
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length);
                }
            }
        }
        boardObj.setBoard(board)
        boardObj.assignCandidateLists()
        boardObj.bruteforce()
        var solution = 
        [
          [5, 3, 4, 6, 7, 8, 9, 1, 2],
          [6, 7, 2, 1, 9, 5, 3, 4, 8],
          [1, 9, 8, 3, 4, 2, 5, 6, 7],
          [8, 5, 9, 7, 6, 1, 4, 2, 3],
          [4, 2, 6, 8, 5, 3, 7, 9, 1],
          [7, 1, 3, 9, 2, 4, 8, 5, 6],
          [9, 6, 1, 5, 3, 7, 2, 8, 4],
          [2, 8, 7, 4, 1, 9, 6, 3, 5],
          [3, 4, 5, 2, 8, 6, 1, 7, 9]
        ]
        for (let r = 0; r < solution.length; r++) {
            for (let c = 0; c < solution.length; c++) {
                expect(boardObj.getBoard()[r][c].getValue()).toBe(solution[r][c])
                expect(boardObj.getSolutions()[0][r][c]).toBe(solution[r][c])
            }
        }

        // Bruteforce on a solved board.
        solution = 
        [
          [5, 3, 4, 6, 7, 8, 9, 1, 2],
          [6, 7, 2, 1, 9, 5, 3, 4, 8],
          [1, 9, 8, 3, 4, 2, 5, 6, 7],
          [8, 5, 9, 7, 6, 1, 4, 2, 3],
          [4, 2, 6, 8, 5, 3, 7, 9, 1],
          [7, 1, 3, 9, 2, 4, 8, 5, 6],
          [9, 6, 1, 5, 3, 7, 2, 8, 4],
          [2, 8, 7, 4, 1, 9, 6, 3, 5],
          [3, 4, 5, 2, 8, 6, 1, 7, 9]
        ]
        board = solution
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c] == 0) {
                    board[r][c] = new Tile(r, c, null, "", true, board.length);
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length);
                }
            }
        }
        boardObj.solutions = []
        boardObj.setBoard(board)
        solution = 
        [
          [5, 3, 4, 6, 7, 8, 9, 1, 2],
          [6, 7, 2, 1, 9, 5, 3, 4, 8],
          [1, 9, 8, 3, 4, 2, 5, 6, 7],
          [8, 5, 9, 7, 6, 1, 4, 2, 3],
          [4, 2, 6, 8, 5, 3, 7, 9, 1],
          [7, 1, 3, 9, 2, 4, 8, 5, 6],
          [9, 6, 1, 5, 3, 7, 2, 8, 4],
          [2, 8, 7, 4, 1, 9, 6, 3, 5],
          [3, 4, 5, 2, 8, 6, 1, 7, 9]
        ]
        boardObj.assignCandidateLists()
        boardObj.bruteforce()
        for (let r = 0; r < solution.length; r++) {
            for (let c = 0; c < solution.length; c++) {
                expect(boardObj.getSolutions()[0][r][c]).toBe(solution[r][c])
            }
        }

        // Bruteforce on a board with more than one solution
        const b = new Board();
        let values = 
        [
            [2, 9, 5, 7, 4, 3, 8, 6, 1],
            [4, 3, 1, 8, 6, 5, 9, 0, 0],
            [8, 7, 6, 1, 9, 2, 5, 4, 3],
            [3, 8, 7, 4, 5, 9, 2, 1, 6],
            [6, 1, 2, 3, 8, 7, 4, 9, 5],
            [5, 4, 9, 2, 1, 6, 7, 3, 8],
            [7, 6, 3, 5, 2, 4, 1, 8, 9],
            [9, 2, 8, 6, 7, 1, 3, 5, 4],
            [1, 5, 4, 9, 3, 8, 6, 0, 0]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        b.setBoard(values)
        b.assignCandidateLists()
        b.bruteforce(3)
        let solution1 = 
        [
            [2, 9, 5, 7, 4, 3, 8, 6, 1],
            [4, 3, 1, 8, 6, 5, 9, 2, 7],
            [8, 7, 6, 1, 9, 2, 5, 4, 3],
            [3, 8, 7, 4, 5, 9, 2, 1, 6],
            [6, 1, 2, 3, 8, 7, 4, 9, 5],
            [5, 4, 9, 2, 1, 6, 7, 3, 8],
            [7, 6, 3, 5, 2, 4, 1, 8, 9],
            [9, 2, 8, 6, 7, 1, 3, 5, 4],
            [1, 5, 4, 9, 3, 8, 6, 7, 2]
        ]
        let solution2 = 
        [
            [2, 9, 5, 7, 4, 3, 8, 6, 1],
            [4, 3, 1, 8, 6, 5, 9, 7, 2],
            [8, 7, 6, 1, 9, 2, 5, 4, 3],
            [3, 8, 7, 4, 5, 9, 2, 1, 6],
            [6, 1, 2, 3, 8, 7, 4, 9, 5],
            [5, 4, 9, 2, 1, 6, 7, 3, 8],
            [7, 6, 3, 5, 2, 4, 1, 8, 9],
            [9, 2, 8, 6, 7, 1, 3, 5, 4],
            [1, 5, 4, 9, 3, 8, 6, 2, 7]
        ]
        expect(b.solutions.length).toBe(2)
        expect(b.isArrayInSolutions(solution1)).toBeTruthy()
        expect(b.isArrayInSolutions(solution2)).toBeTruthy()

        // Bruteforce on unsolvable board
        values = 
        [
            [9, 9, 5, 7, 4, 3, 8, 6, 1],
            [4, 3, 1, 8, 6, 5, 9, 0, 0],
            [8, 7, 6, 1, 9, 2, 5, 4, 3],
            [3, 8, 7, 4, 5, 9, 2, 1, 6],
            [6, 1, 2, 3, 8, 7, 4, 9, 5],
            [5, 4, 9, 2, 1, 6, 7, 3, 8],
            [7, 6, 3, 5, 2, 4, 1, 8, 9],
            [9, 2, 8, 6, 7, 1, 3, 5, 4],
            [1, 5, 4, 9, 3, 8, 6, 0, 0]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        b.setBoard(values)
        b.assignCandidateLists()
        b.bruteforce(1)
        expect(b.solutions.length).toBe(0)

    });
    it("assignCandidateList() should assign the candidate list for all tiles", () => {
        const boardObj = new Board();
        var board = 
        [
          [0, 0, 0, 0, 0, 8, 4, 2, 9],
          [0, 1, 5, 9, 2, 6, 3, 7, 8],
          [0, 2, 8, 3, 4, 7, 5, 6, 1],
          [0, 7, 2, 0, 1, 3, 9, 8, 4],
          [8, 3, 1, 6, 9, 4, 2, 5, 7],
          [5, 4, 9, 8, 7, 2, 6, 1, 3],
          [1, 5, 7, 4, 6, 9, 8, 3, 2],
          [3, 9, 6, 2, 8, 1, 7, 4, 5],
          [2, 8, 4, 7, 3, 5, 1, 9, 6]
        ];
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                board[r][c] = new Tile(r, c, board[r][c], "", true, board.length);
            }
        }
        boardObj.setBoard(board);
        boardObj.generateRelatedTiles()
        boardObj.assignCandidateLists()
        let candidateList = boardObj.getBoard()[0][0].getCandidateList()
        expect(candidateList.length).toBe(2);expect(candidateList.includes(6)).toBeTruthy();expect(candidateList.includes(7)).toBeTruthy()
        candidateList = boardObj.getBoard()[1][0].getCandidateList() // row = 1, column = 0
        expect(candidateList.length).toBe(1);expect(candidateList.includes(4)).toBeTruthy()
        candidateList = boardObj.getBoard()[0][1].getCandidateList() // row = 0, column = 1
        expect(candidateList.length).toBe(1);expect(candidateList.includes(6)).toBeTruthy() 
    })
    it("singleCandidates() should set the value of all tiles with one candidate to that value", () => {
        const board = new Board()
        var boardNumbers = [
            [1, 2, 0, 4, 5, 6, 7, 8, 9],
            [0, 5, 6, 0, 0, 0, 0, 0, 0],
            [7, 8, 9, 0, 0, 0, 0, 0, 0],
            [2, 0, 0, 0, 0, 0, 0, 0, 0],
            [3, 0, 0, 0, 0, 0, 0, 0, 0],
            [5, 0, 0, 0, 0, 0, 0, 0, 0],
            [6, 0, 0, 0, 0, 0, 0, 0, 0],
            [8, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0]
        ]
        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        board.setBoard(boardNumbers)
        board.generateRelatedTiles()
        board.assignCandidateLists()
        while(board.singleCandidates()) {}
        expect(board.getBoard()[2][0].getValue()).toBe(7)
        expect(board.getBoard()[0][2].getValue()).toBe(3)
        expect(board.getBoard()[1][0].getValue()).toBe(4)
        expect(board.getBoard()[8][0].getValue()).toBe(9)
        boardNumbers = [
            [0, 0, 0, 0, 0, 0, 3, 0, 8],
            [4, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 7, 1, 0, 6, 0],
            [0, 0, 3, 0, 0, 0, 5, 0, 0],
            [0, 9, 5, 0, 0, 3, 7, 2, 0],
            [0, 1, 8, 0, 0, 0, 0, 0, 9],
            [0, 0, 0, 9, 0, 0, 0, 0, 0],
            [0, 0, 0, 3, 2, 0, 9, 0, 5],
            [0, 0, 0, 0, 1, 7, 0, 0, 2]
        ]
        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        board.setBoard(boardNumbers)
        board.generateRelatedTiles()
        board.assignCandidateLists()
        expect(board.singleCandidates(true)).toEqual("Try using Single Candidate on tile C9.")
    })
    it("hiddenSingles() should set values according to the strategy", () => {
        let board = new Board()
        let boardNumbers = [
            [2, 0, 0, 0, 7, 0, 0, 3, 8],
            [0, 0, 0, 0, 0, 6, 0, 7, 0],
            [3, 0, 0, 0, 4, 0, 6, 0, 0],
            [0, 0, 8, 0, 2, 0, 7, 0, 0],
            [1, 0, 0, 0, 0, 0, 0, 0, 6],
            [0, 0, 7, 0, 3, 0, 4, 0, 0],
            [0, 0, 4, 0, 8, 0, 0, 0, 9],
            [0, 6, 0, 4, 0, 0, 0, 0, 0],
            [9, 1, 0, 0, 6, 0, 0, 0, 2]
        ]
        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        board.setBoard(boardNumbers)
        board.generateRelatedTiles()
        board.assignCandidateLists()
        let b = board.getBoard()
        let t = null; let tc = null

        // tiles [r,c] = [0,0], [1,0] (shouldn't change a value and should remove candidates)
        t = b[0][0];tc = t.getCandidateList()
        expect(t.value).toBe(2);expect(tc.length).toBe(0)
        t = b[1][0];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(3);expect(tc.includes(4)).toBeTruthy()

        // tiles [r,c] = [0,1], [0,2] (by row (z === 0))
        t = b[0][1];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(3)
        t = b[0][2];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(4)

        // tiles [r,c] = [8,7] (by column (z === 1))
        t = b[8][7];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(3)

        // tiles [r,c] = [7,0] (by box (z === 2))
        t = b[7][0];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(3)

        board.hiddenSingles()

        // tiles [r,c] = [0,0], [1,0] (shouldn't change a value and should remove candidates)
        t = b[0][0];tc = t.getCandidateList()
        expect(t.value).toBe(2);expect(tc.length).toBe(0)
        t = b[1][0];tc = t.getCandidateList()
        expect(t.value).toBe(null);expect(tc.length).toBe(1);expect(tc.includes(5)).toBeTruthy();expect(tc.includes(4)).toBeFalsy()

        // tiles [r,c] = [0,1], [0,2] (by row (z === 0))
        t = b[0][1];tc = t.getCandidateList()
        expect(t.value).toBe(4);expect(tc.length).toBe(0)
        t = b[0][2];tc = t.getCandidateList()
        expect(t.value).toBe(6);expect(tc.length).toBe(0)

        // tiles [r,c] = [8,7] (by column (z === 1))
        t = b[8][7];tc = t.getCandidateList()
        expect(t.value).toBe(4);expect(tc.length).toBe(0)

        // tiles [r,c] = [7,0] (by box (z === 2))
        t = b[7][0];tc = t.getCandidateList()
        expect(t.value).toBe(8);expect(tc.length).toBe(0)

        // Testing Hints
        board = new Board()
        boardNumbers = [
            [2, 0, 6, 0, 7, 0, 0, 3, 8],
            [0, 0, 0, 0, 0, 6, 0, 7, 0],
            [3, 0, 0, 0, 4, 0, 6, 0, 0],
            [0, 0, 8, 0, 2, 0, 7, 0, 0],
            [1, 0, 0, 0, 0, 0, 0, 0, 6],
            [6, 0, 7, 0, 3, 0, 4, 0, 0],
            [0, 0, 4, 0, 8, 0, 0, 0, 9],
            [0, 6, 0, 4, 0, 0, 0, 0, 0],
            [9, 1, 0, 0, 6, 0, 0, 0, 2]
        ]
        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        board.setBoard(boardNumbers)
        board.generateRelatedTiles()
        board.assignCandidateLists()
        b = board.getBoard()
        t = null

        expect(board.hiddenSingles(true)).toEqual("Use Hidden Singles on row A<br> Learn more at sudokuwiki.org/Getting_Started")
        t = b[0][1]; t.setValue(4); t.setCandidateList([]); t.removeCandidateFromRelatedTiles(4)
        expect(board.hiddenSingles(true)).toEqual("Use Hidden Singles on column 1<br> Learn more at sudokuwiki.org/Getting_Started")
        t = b[3][0]; t.setValue(4); t.setCandidateList([]); t.removeCandidateFromRelatedTiles(4)
        expect(board.hiddenSingles(true)).toEqual("Use Hidden Singles on box 1<br> Learn more at sudokuwiki.org/Getting_Started")
        t = b[2][1]; t.setValue(7); t.setCandidateList([]); t.removeCandidateFromRelatedTiles(7)
        expect(board.hiddenSingles(true)).toEqual("Use Hidden Singles on row B<br> Learn more at sudokuwiki.org/Getting_Started")
    })
    it("hiddenCandidates() should remove candidates arcording to strategy", () => {
        const boardObj = new Board()
        let boardNumbers = [
            [9,0,1,5,0,0,0,4,6],
            [4,2,5,0,9,0,0,8,1],
            [8,6,0,0,1,0,0,2,0],
            [5,0,2,0,0,0,0,0,0],
            [0,1,9,0,0,0,4,6,0],
            [6,0,0,0,0,0,0,0,2],
            [1,9,6,0,4,0,2,5,3],
            [2,0,0,0,6,0,8,1,7],
            [0,0,0,0,0,1,6,9,4]
        ]

        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        boardObj.setBoard(boardNumbers)
        boardObj.generateRelatedTiles()
        boardObj.assignCandidateLists()
        const board = boardObj.getBoard()

        expect([1,3,4,6,7,8,9]).toEqual(expect.arrayContaining(board[3][3].getCandidateList()))
        expect([3,4,6,7,8,9]).toEqual(expect.arrayContaining(board[3][5].getCandidateList()))
        expect([1,3,4,7,8,9]).toEqual(expect.arrayContaining(board[5][3].getCandidateList()))
        expect([3,4,5,7,8,9]).toEqual(expect.arrayContaining(board[5][5].getCandidateList()))

        boardObj.hiddenCandidates()

        expect([1,4,6,9]).toEqual(expect.arrayContaining(board[3][3].getCandidateList()))
        expect([4,6,9]).toEqual(expect.arrayContaining(board[3][5].getCandidateList()))
        expect([1,4,9]).toEqual(expect.arrayContaining(board[5][3].getCandidateList()))
        expect([4,9]).toEqual(expect.arrayContaining(board[5][5].getCandidateList()))
        

    })
    it("hiddenCandidates() hint mode", () => {
        const boardObj = new Board()
        let boardNumbers = [
            [9,0,1,5,0,0,0,4,6],
            [4,2,5,0,9,0,0,8,1],
            [8,6,0,0,1,0,0,2,0],
            [5,0,2,0,0,0,0,0,0],
            [0,1,9,0,0,0,4,6,0],
            [6,0,0,0,0,0,0,0,2],
            [1,9,6,0,4,0,2,5,3],
            [2,0,0,0,6,0,8,1,7],
            [0,0,0,0,0,1,6,9,4]
        ]

        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        boardObj.setBoard(boardNumbers)
        boardObj.generateRelatedTiles()
        boardObj.assignCandidateLists()
        const board = boardObj.getBoard()


        expect([3,7]).toEqual(expect.arrayContaining(board[0][1].getCandidateList()))
        expect([2,3,7,8]).toEqual(expect.arrayContaining(board[0][4].getCandidateList()))
        expect([2,3,7,8]).toEqual(expect.arrayContaining(board[0][5].getCandidateList()))

        expect(boardObj.hiddenCandidates(true)).toEqual("There are 2 hidden candidates in row A")

        expect([3,7]).toEqual(expect.arrayContaining(board[0][1].getCandidateList()))
        expect([2,3,7,8]).toEqual(expect.arrayContaining(board[0][4].getCandidateList()))
        expect([2,3,7,8]).toEqual(expect.arrayContaining(board[0][5].getCandidateList()))


    })
    it("nakedCandidatesPair() should remove numbers from candidateLists according to the strategy", () => {
        const board = new Board()
        let boardNumbers = [
            [4, 0, 0, 0, 0, 0, 9, 3, 8],
            [0, 3, 2, 0, 9, 4, 1, 0, 0],
            [0, 9, 5, 3, 0, 0, 2, 4, 0],
            [3, 7, 0, 6, 0, 9, 0, 0, 4],
            [5, 2, 9, 0, 0, 1, 6, 7, 3],
            [6, 0, 4, 7, 0, 3, 0, 9, 0],
            [9, 5, 7, 0, 0, 8, 3, 0, 0],
            [0, 0, 3, 9, 0, 0, 4, 0, 0],
            [2, 4, 0, 0, 3, 0, 7, 0, 9]
        ]
        for (let r = 0; r < boardNumbers.length; r++) {
            for (let c = 0; c < boardNumbers.length; c++) {
                if (boardNumbers[r][c] == 0)
                    boardNumbers[r][c] = new Tile(r, c, null, "", true, boardNumbers.length)
                else if (boardNumbers[r][c] != 0)
                    boardNumbers[r][c] = new Tile(r, c, boardNumbers[r][c], "", false, boardNumbers.length)
            }
        }
        board.setBoard(boardNumbers)
        board.generateRelatedTiles()
        board.assignCandidateLists()
        const b = board.getBoard()
        let t = null
        // BEFORE CALLING NAKEDCANDIDATESPAIR

        // tiles [r,c] = [0,1], [0,2]
        t = b[0][1].getCandidateList()
        expect(t.length).toBe(2);expect(t.includes(1)).toBeTruthy();expect(t.includes(6)).toBeTruthy()
        t = b[0][2].getCandidateList()
        expect(t.length).toBe(2);expect(t.includes(1)).toBeTruthy();expect(t.includes(6)).toBeTruthy()

        // tiles [r,c] = [0,3], [0,4], [0,5]
        t = b[0][3].getCandidateList()
        expect(t.length).toBe(3);expect(t.includes(1)).toBeTruthy();expect(t.includes(2)).toBeTruthy();expect(t.includes(5)).toBeTruthy()
        t = b[0][4].getCandidateList()
        expect(t.length).toBe(5);expect(t.includes(1)).toBeTruthy();expect(t.includes(2)).toBeTruthy();expect(t.includes(5)).toBeTruthy();expect(t.includes(6)).toBeTruthy();expect(t.includes(7)).toBeTruthy()
        t = b[0][5].getCandidateList()
        expect(t.length).toBe(4);expect(t.includes(2)).toBeTruthy();expect(t.includes(5)).toBeTruthy();expect(t.includes(6)).toBeTruthy();expect(t.includes(7)).toBeTruthy()

        // tile [r,c] = [2,0]
        t = b[2][0].getCandidateList()
        expect(t.length).toBe(3);expect(t.includes(1)).toBeTruthy();expect(t.includes(7)).toBeTruthy();expect(t.includes(8)).toBeTruthy()

        board.nakedCandidates(2)
        
        // AFTER CALLING NAKEDCANDIDATESPAIR
        expect(b[0][0].getValue()).toBe(4)
        // tiles [r,c] = [0,1], [0,2]
        t = b[0][1].getCandidateList()
        expect(t.length).toBe(2);expect(t.includes(1)).toBeTruthy();expect(t.includes(6)).toBeTruthy()
        t = b[0][2].getCandidateList()
        expect(t.length).toBe(2);expect(t.includes(1)).toBeTruthy();expect(t.includes(6)).toBeTruthy()
        
        // tiles [r,c] = [0,3], [0,4], [0,5]
        t = b[0][3].getCandidateList()
        expect(t.length).toBe(2);expect(t.includes(2)).toBeTruthy();expect(t.includes(5)).toBeTruthy()
        t = b[0][4].getCandidateList()
        expect(t.length).toBe(1);expect(t.includes(7)).toBeTruthy()
        t = b[0][5].getCandidateList()
        expect(t.length).toBe(3);expect(t.includes(2)).toBeTruthy();expect(t.includes(5)).toBeTruthy();expect(t.includes(7)).toBeTruthy()

        // tile [r,c] = [2,0]
        t = b[2][0].getCandidateList()
        expect(t.length).toBe(1);expect(t.includes(8)).toBeTruthy()

    })

    it("nakedCandidatesPair() should remove numbers from candidateLists according to the strategy", () => {
        const boardObj = new Board();
        
        let board =
        [
            [4, 0, 0, 0, 0, 0, 9, 3, 8],
            [0, 3, 2, 0, 9, 4, 1, 0, 0],
            [0, 9, 5, 3, 0, 0, 2, 4, 0],
            [3, 7, 0, 6, 0, 9, 0, 0, 4],
            [5, 2, 9, 0, 0, 1, 6, 7, 3],
            [6, 0, 4, 7, 0, 3, 0, 9, 0],
            [9, 5, 7, 0, 0, 8, 3, 0, 0],
            [0, 0, 3, 9, 0, 0, 4, 0, 0],
            [2, 4, 0, 0, 3, 0, 7, 0, 9]
        ]

        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateLists()        
        
        expect(boardObj.getBoard()[0][3].getCandidateList()).toEqual(expect.arrayContaining([1,2,5]))
        expect([1,2,5]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][3].getCandidateList()))
        expect(boardObj.getBoard()[0][4].getCandidateList()).toEqual(expect.arrayContaining([1,2,5,6,7]))
        expect([1,2,5,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][4].getCandidateList()))
        expect(boardObj.getBoard()[0][5].getCandidateList()).toEqual(expect.arrayContaining([2,5,6,7]))
        expect([2,5,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][5].getCandidateList()))
        expect(boardObj.getBoard()[2][0].getCandidateList()).toEqual(expect.arrayContaining([1,7,8]))
        expect([1,7,8]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][0].getCandidateList()))
        expect(boardObj.getBoard()[2][4].getCandidateList()).toEqual(expect.arrayContaining([1,6,7,8]))
        expect([1,6,7,8]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][4].getCandidateList()))
        
        boardObj.nakedCandidates(2)
        
        expect(boardObj.getBoard()[0][3].getCandidateList()).toEqual(expect.arrayContaining([2,5]))
        expect([2,5]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][3].getCandidateList()))
        //expect(boardObj.getBoard()[0][4].getCandidateList()).toEqual(expect.arrayContaining([2,5,7]))
        expect([2,5,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][4].getCandidateList()))
        expect(boardObj.getBoard()[0][5].getCandidateList()).toEqual(expect.arrayContaining([2,5,7]))
        expect([2,5,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][5].getCandidateList()))
        expect(boardObj.getBoard()[2][0].getCandidateList()).toEqual(expect.arrayContaining([8]))
        expect([8]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][0].getCandidateList()))
        expect(boardObj.getBoard()[2][4].getCandidateList()).toEqual(expect.arrayContaining([1,8]))
        expect([1,8]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][4].getCandidateList()))
        
    })
    
    it("nakedCandidatesTriple() should remove numbers from candidateLists according to the strategy", () => {
        const boardObj = new Board();
        let board =
        [
            [0, 7, 0, 4, 0, 8, 0, 2, 9],
            [0, 0, 2, 0, 0, 0, 0, 0, 4],
            [8, 5, 4, 0, 2, 0, 0, 0, 7],
            [0, 0, 8, 3, 7, 4, 2, 0, 0],
            [0, 2, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 3, 2, 6, 1, 7, 0, 0],
            [0, 0, 0, 0, 9, 3, 6, 1, 2],
            [2, 0, 0, 0, 0, 0, 4, 0, 3],
            [1, 3, 0, 6, 4, 2, 0, 7, 0]
        ]

        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateLists()

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,5,6,7,9]))
        expect([4,5,6,7,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][0].getCandidateList()))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,5,6,7,9]))
        expect([1,5,6,7,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][2].getCandidateList()))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3,5,8,9]))
        expect([1,3,5,8,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][6].getCandidateList()))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,6,8,9]))
        expect([3,4,5,6,8,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][7].getCandidateList()))

        expect(boardObj.nakedCandidates(3, true)).toEqual("Use Naked Candidates on tiles E4, E5 and E6.<br> Learn more at sudokuwiki.org/Naked_Candidates")
        boardObj.nakedCandidates(3)

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,6,7]))
        expect([4,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][0].getCandidateList()))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,6,7]))
        expect([1,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][2].getCandidateList()))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3]))
        expect([1,3]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][6].getCandidateList()))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))
        expect([3,4,6]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][7].getCandidateList()))

    })

    it("nakedCandidatesQuads() should remove numbers from candidateLists according to the strategy", () => {
        const boardObj = new Board();
        let board =
        [
            [0, 0, 0, 0, 3, 0, 0, 8, 6],
            [0, 0, 0, 0, 2, 0, 0, 4, 0],
            [0, 9, 0, 0, 7, 8, 5, 2, 0],
            [3, 7, 1, 8, 5, 6, 2, 9, 4],
            [9, 0, 0, 1, 4, 2, 3, 7, 5],
            [4, 0, 0, 3, 9, 7, 6, 1, 8],
            [2, 0, 0, 7, 0, 3, 8, 5, 9],
            [0, 3, 9, 2, 0, 5, 4, 6, 7],
            [7, 0, 0, 9, 0, 4, 1, 3, 2]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateLists()

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([1,2,4,5]))
        expect([1,2,4,5]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][1].getCandidateList()))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,5,7]))
        expect([2,4,5,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][2].getCandidateList()))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,5,6,7,8]))
        expect([3,5,6,7,8]).toEqual(expect.arrayContaining(boardObj.getBoard()[1][2].getCandidateList()))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))
        expect([3,4,6]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][2].getCandidateList()))

        boardObj.nakedCandidates(4)

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([2,4]))
        expect([2,4]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][1].getCandidateList()))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,7]))
        expect([2,4,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][2].getCandidateList()))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,7]))
        expect([3,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[1][2].getCandidateList()))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4]))
        expect([3,4]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][2].getCandidateList()))

    })
    it("boxLineReduction() should remove cadidates according to strategy", ()=>{
        const boardObj = new Board();
        let board =
        [
            [0,1,6,0,0,7,8,0,3],
            [0,9,0,8,0,0,0,0,0],
            [8,7,0,0,0,1,0,6,0],
            [0,4,8,0,0,0,3,0,0],
            [6,5,0,0,0,9,0,8,2],
            [0,3,9,0,0,0,6,5,0],
            [0,6,0,9,0,0,0,2,0],
            [0,8,0,0,0,2,9,3,6],
            [9,2,4,6,0,0,5,1,0]
        ]
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }
        boardObj.setBoard(board)
        boardObj.assignCandidateLists()
        expect(boardObj.getBoard()[0][7].getCandidateList()).toEqual(expect.arrayContaining([4,9]))
        expect(boardObj.getBoard()[1][7].getCandidateList()).toEqual(expect.arrayContaining([4,7]))
        expect(boardObj.getBoard()[1][6].getCandidateList()).toEqual(expect.arrayContaining([1,2,4,7]))
        expect(boardObj.getBoard()[1][8].getCandidateList()).toEqual(expect.arrayContaining([1,4,5,7]))
        expect(boardObj.getBoard()[2][6].getCandidateList()).toEqual(expect.arrayContaining([2,4]))
        expect(boardObj.getBoard()[2][8].getCandidateList()).toEqual(expect.arrayContaining([4,5,9]))
        boardObj.boxLineReduction()
        expect(boardObj.getBoard()[0][7].getCandidateList()).toEqual(expect.arrayContaining([4,9]))
        expect(boardObj.getBoard()[1][7].getCandidateList()).toEqual(expect.arrayContaining([4,7]))
        expect(boardObj.getBoard()[1][6].getCandidateList()).toEqual(expect.arrayContaining([1,2,7]))
        expect(boardObj.getBoard()[1][8].getCandidateList()).toEqual(expect.arrayContaining([1,5,7]))
        expect(boardObj.getBoard()[2][6].getCandidateList()).toEqual(expect.arrayContaining([2]))
        expect(boardObj.getBoard()[2][8].getCandidateList()).toEqual(expect.arrayContaining([5,9]))
    })
    it("xWing() should remove numbers from candidateLists according to the strategy", () => {
        // Test column removal x-wing
        const boardObj = new Board();
        let board =
        [
            [1, 0, 0, 0, 0, 0, 5, 6, 9],
            [4, 9, 2, 0, 5, 6, 1, 0, 8],
            [0, 5, 6, 1, 0, 9, 2, 4, 0],
            [0, 0, 9, 6, 4, 0, 8, 0, 1],
            [0, 6, 4, 0, 1, 0, 0, 0, 0],
            [2, 1, 8, 0, 3, 5, 6, 0, 4],
            [0, 4, 0, 5, 0, 0, 0, 1, 6],
            [9, 0, 5, 0, 6, 1, 4, 0, 2],
            [6, 2, 1, 0, 0, 0, 0, 0, 5]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
       
        boardObj.assignCandidateLists()
        expect(boardObj.xWing(true)).toEqual("Try and look at the following rows: F and B. You can use the x-wing strategy with the candidate: 7<br>Learn more at sudokuwiki.org/X_Wing_Strategy")
        boardObj.xWing()
        expect(boardObj.getBoard()[0][3].getCandidateList()).toEqual(expect.arrayContaining([2,3,4,8]))
        expect(boardObj.getBoard()[4][3].getCandidateList()).toEqual(expect.arrayContaining([2,8,9]))
        expect(boardObj.getBoard()[7][3].getCandidateList()).toEqual(expect.arrayContaining([3,8]))
        expect(boardObj.getBoard()[8][3].getCandidateList()).toEqual(expect.arrayContaining([3,4,8,9]))
        expect(boardObj.getBoard()[7][7].getCandidateList()).toEqual(expect.arrayContaining([3,8]))
        expect(boardObj.getBoard()[8][7].getCandidateList()).toEqual(expect.arrayContaining([3,8,9]))

        // Test row removal x-wing
        board =
        [
            [0, 0, 0, 0, 0, 0, 0, 9, 4],
            [7, 6, 0, 9, 1, 0, 0, 5, 0],
            [0, 9, 0, 0, 0, 2, 0, 8, 1],
            [0, 7, 0, 0, 5, 0, 0, 1, 0],
            [0, 0, 0, 7, 0, 9, 0, 0, 0],
            [0, 8, 0, 0, 3, 1, 0, 6, 7],
            [2, 4, 0, 1, 0, 0, 0, 7, 0],
            [0, 1, 0, 0, 9, 0, 0, 4, 5],
            [9, 0, 0, 0, 0, 0, 1, 0, 0]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
       
        boardObj.assignCandidateLists()
        expect(boardObj.xWing(true)).toEqual("Try and look at the following columns: 8 and 5. You can use the x-wing strategy with the candidate: 2<br>Learn more at sudokuwiki.org/X_Wing_Strategy")
        boardObj.xWing()
        expect(boardObj.getBoard()[4][1].getCandidateList()).toEqual(expect.arrayContaining([3,5]))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,3,4,5,6]))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,8]))
        expect(boardObj.getBoard()[4][8].getCandidateList()).toEqual(expect.arrayContaining([3,8]))
        expect(boardObj.getBoard()[8][3].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,6,8]))
        expect(boardObj.getBoard()[8][8].getCandidateList()).toEqual(expect.arrayContaining([3,6,8]))

        // Test method on a board where it can't be used.
        board = // puzzle_2_4_110.dat
        [
            [0, 0, 1, 0, 0, 0, 0, 7, 0],
            [2, 0, 0, 0, 0, 6, 9, 0, 4],
            [0, 9, 4, 0, 0, 8, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 0, 0, 0],
            [0, 1, 0, 5, 0, 0, 0, 0, 3],
            [7, 0, 6, 0, 2, 0, 0, 4, 0],
            [0, 0, 7, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 4, 6, 0, 0],
            [0, 0, 9, 0, 3, 0, 4, 8, 1]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
       
        boardObj.assignCandidateLists()
        expect(boardObj.xWing(true)).toEqual("")
        expect(boardObj.xWing()).toBeFalsy()

    })
    it("pointingRemoval() should remove numbers from candidateLists according to the strategy", () => {
        const boardObj = new Board();
        let board =
        [
            [0, 3, 2, 0, 0, 6, 1, 0, 0],
            [4, 1, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 9, 0, 1, 0, 0, 0],
            [5, 0, 0, 0, 9, 0, 0, 0, 4],
            [0, 6, 0, 0, 0, 0, 0, 7, 1],
            [3, 0, 0, 0, 2, 0, 0, 0, 5],
            [0, 0, 0, 5, 0, 8, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 5, 1, 9],
            [0, 5, 7, 0, 0, 9, 8, 6, 0]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
       
        boardObj.assignCandidateLists()
        expect(boardObj.getBoard()[1][6].getCandidateList()).toEqual(expect.arrayContaining([2,3,6,7,9]))
        expect(boardObj.getBoard()[1][7].getCandidateList()).toEqual(expect.arrayContaining([2,3,5,8,9]))
        expect(boardObj.getBoard()[1][8].getCandidateList()).toEqual(expect.arrayContaining([2,3,6,7,8]))
        expect(boardObj.getBoard()[0][7].getCandidateList()).toEqual(expect.arrayContaining([4,5,8,9]))
        expect(boardObj.getBoard()[2][7].getCandidateList()).toEqual(expect.arrayContaining([2,3,4,5,8]))
        expect(boardObj.pointingRemoval(true)).toEqual("Try looking at tile B4 and use pointing pairs with the candidate 2<br>Learn more at sudokuwiki.org/Intersection_Removal")
        boardObj.pointingRemoval()
        expect(boardObj.getBoard()[1][6].getCandidateList()).toEqual(expect.arrayContaining([3,7,9]))
        expect(boardObj.getBoard()[1][7].getCandidateList()).toEqual(expect.arrayContaining([3,5,9]))
        expect(boardObj.getBoard()[1][8].getCandidateList()).toEqual(expect.arrayContaining([3,6,7,8]))
        expect(boardObj.getBoard()[0][7].getCandidateList()).toEqual(expect.arrayContaining([4,5,9]))
        expect(boardObj.getBoard()[2][7].getCandidateList()).toEqual(expect.arrayContaining([2,3,4,5]))
        boardObj.pointingRemoval() // Used to remove the last pointing pair.
        expect(boardObj.pointingRemoval(true)).toEqual("")
        expect(boardObj.pointingRemoval()).toBeFalsy()
        
        board =
        [
            [0, 0, 0, 0, 0, 0, 0, 9, 4],
            [7, 6, 0, 9, 1, 0, 0, 5, 0],
            [0, 9, 0, 0, 0, 2, 0, 8, 1],
            [0, 7, 0, 0, 5, 0, 0, 1, 0],
            [0, 0, 0, 7, 0, 9, 0, 0, 0],
            [0, 8, 0, 0, 3, 1, 0, 6, 7],
            [2, 4, 0, 1, 0, 0, 0, 7, 0],
            [0, 1, 0, 0, 9, 0, 0, 4, 5],
            [9, 0, 0, 0, 0, 0, 1, 0, 0]
        ]
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
       
        boardObj.assignCandidateLists()
        expect(boardObj.pointingRemoval(true)).toEqual("Try looking at tile C7 and use pointing pairs with the candidate 6<br>Learn more at sudokuwiki.org/Intersection_Removal")
    })
    it("copyBoard() should make a new board which is equivalent, but changeable without changing the original board", () => {
        let board = new Board()
        let values = [
            [8, 9, 0, 7, 4, 0, 1, 5, 0],
            [7, 0, 1, 0, 2, 0, 4, 8, 6],
            [0, 6, 0, 1, 3, 0, 0, 0, 0],
            [0, 1, 9, 0, 8, 3, 7, 4, 2],
            [2, 0, 7, 5, 0, 9, 6, 0, 0],
            [0, 0, 6, 0, 0, 4, 9, 0, 0],
            [9, 0, 3, 0, 0, 7, 0, 2, 1],
            [0, 2, 8, 3, 0, 0, 0, 7, 4],
            [1, 0, 0, 8, 5, 2, 0, 0, 9]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        board.setBoard(values);
        board.generateRelatedTiles()
        board.board[2][0].assignCandidateList()
        let newBoard = board.copyBoard()
        expect(board.solutions.length).toBe(0);expect(newBoard.solutions.length).toBe(0)

        expect(board.board[0][2].getCandidateList().length).toBe(0);expect(newBoard.board[0][2].getCandidateList().length).toBe(0)
        expect(board.board[2][0].getCandidateList().length).toBe(2);expect(board.board[2][0].getCandidateList().includes(4)).toBeTruthy();expect(board.board[2][0].getCandidateList().includes(5)).toBeTruthy()
        expect(newBoard.board[2][0].getCandidateList().length).toBe(2);expect(newBoard.board[2][0].getCandidateList().includes(4)).toBeTruthy();expect(newBoard.board[2][0].getCandidateList().includes(5)).toBeTruthy()

        expect(board.board[0][2].getIsTextfield()).toBeTruthy();expect(newBoard.board[0][2].getIsTextfield()).toBeTruthy()
        expect(board.board[0][1].getIsTextfield()).toBeFalsy();expect(newBoard.board[0][1].getIsTextfield()).toBeFalsy()
        expect(board.board[0][2].getValue()).toBe(null);expect(newBoard.board[0][2].getValue()).toBe(null)
        
        newBoard.assignCandidateLists()
        
        expect(board.board[0][2].getCandidateList().length).toBe(0);expect(newBoard.board[0][2].getCandidateList().length).toBe(1);expect(newBoard.board[0][2].getCandidateList().includes(2)).toBeTruthy()
        
        newBoard.solve()
        
        expect(board.board[0][2].getIsTextfield()).toBeTruthy();expect(newBoard.board[0][2].getIsTextfield()).toBeFalsy()
        expect(board.board[0][1].getIsTextfield()).toBeFalsy();expect(newBoard.board[0][1].getIsTextfield()).toBeFalsy()
        expect(board.board[0][2].getValue()).toBe(null);expect(newBoard.board[0][2].getValue()).toBe(2)
        expect(board.solutions.length).toBe(0);expect(newBoard.solutions.length).toBe(1)
    })
    it("assignUnassignedCandidateLists() should assign the candidate lists for tiles with no value and no candidate list", () => {
        let board = new Board()
        let values = [
            [8, 9, 0, 7, 4, 0, 1, 5, 0],
            [7, 0, 1, 0, 2, 0, 4, 8, 6],
            [0, 6, 0, 1, 3, 0, 0, 0, 0],
            [0, 1, 9, 0, 8, 3, 7, 4, 2],
            [2, 0, 7, 5, 0, 9, 6, 0, 0],
            [0, 0, 6, 0, 0, 4, 9, 0, 0],
            [9, 0, 3, 0, 0, 7, 0, 2, 1],
            [0, 2, 8, 3, 0, 0, 0, 7, 4],
            [1, 0, 0, 8, 5, 2, 0, 0, 9]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        board.setBoard(values);
        board.generateRelatedTiles()

        board.board[0][2].setCandidateList([9])

        board.assignUnassignedCandidateLists()

        expect(board.board[0][2].getCandidateList().length).toBe(1);expect(board.board[0][2].getCandidateList().includes(9)).toBeTruthy()
        expect(board.board[2][0].getCandidateList().length).toBe(2);expect(board.board[2][0].getCandidateList().includes(4)).toBeTruthy();expect(board.board[2][0].getCandidateList().includes(5)).toBeTruthy()
        expect(board.board[0][0].getCandidateList().length).toBe(0)
    })
    it("getTileRowName() in rowAndColumnNames.js should return one or two letters for enumerating tile rows", () => {
        let t = new Tile(0, null, null, null, null, null);expect(getTileRowName(t)).toEqual("A")
        t = new Tile(1, null, null, null, null, null);expect(getTileRowName(t)).toEqual("B")
        t = new Tile(25, null, null, null, null, null);expect(getTileRowName(t)).toEqual("Z")
        t = new Tile(26, null, null, null, null, null);expect(getTileRowName(t)).toEqual("AA")
        t = new Tile(28, null, null, null, null, null);expect(getTileRowName(t)).toEqual("AC")
        t = new Tile(53, null, null, null, null, null);expect(getTileRowName(t)).toEqual("BB")

        expect(getTileRowName(0)).toEqual("A")
        expect(getTileRowName(1)).toEqual("B")
        expect(getTileRowName(25)).toEqual("Z")
        expect(getTileRowName(26)).toEqual("AA")
        expect(getTileRowName(28)).toEqual("AC")
        expect(getTileRowName(53)).toEqual("BB")
    })
    it("solve() should solve an unsolved sudoku board", () => {
        const boardObj = new Board();
        let board =
        [
            [1, 0, 0, 0, 0, 0, 5, 6, 9],
            [4, 9, 2, 0, 5, 6, 1, 0, 8],
            [0, 5, 6, 1, 0, 9, 2, 4, 0],
            [0, 0, 9, 6, 4, 0, 8, 0, 1],
            [0, 6, 4, 0, 1, 0, 0, 0, 0],
            [2, 1, 8, 0, 3, 5, 6, 0, 4],
            [0, 4, 0, 5, 0, 0, 0, 1, 6],
            [9, 0, 5, 0, 6, 1, 4, 0, 2],
            [6, 2, 1, 0, 0, 0, 0, 0, 5]
        ]

        let solution =
        [
            [1, 8, 7, 4, 2, 3, 5, 6, 9],
            [4, 9, 2, 7, 5, 6, 1, 3, 8],
            [3, 5, 6, 1, 8, 9, 2, 4, 7],
            [5, 3, 9, 6, 4, 7, 8, 2, 1],
            [7, 6, 4, 2, 1, 8, 9, 5, 3],
            [2, 1, 8, 9, 3, 5, 6, 7, 4],
            [8, 4, 3, 5, 9, 2, 7, 1, 6],
            [9, 7, 5, 3, 6, 1, 4, 8, 2],
            [6, 2, 1, 8, 7, 4, 3, 9, 5]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.assignCandidateLists()
        boardObj.solve()
        for (let r = 0; r < solution.length; r++) {
            for (let c = 0; c < solution.length; c++) {
                expect(boardObj.getBoard()[r][c].getValue()).toBe(solution[r][c])
            }
        }
        board =
        [
            [0, 0, 0, 0, 3, 0, 0, 8, 6],
            [0, 0, 0, 0, 2, 0, 0, 4, 0],
            [0, 9, 0, 0, 7, 8, 5, 2, 0],
            [3, 7, 1, 8, 5, 6, 2, 9, 4],
            [9, 0, 0, 1, 4, 2, 3, 7, 5],
            [4, 0, 0, 3, 9, 7, 6, 1, 8],
            [2, 0, 0, 7, 0, 3, 8, 5, 9],
            [0, 3, 9, 2, 0, 5, 4, 6, 7],
            [7, 0, 0, 9, 0, 4, 1, 3, 2]
        ]

        solution =
        [
            [1, 4, 2, 5, 3, 9, 7, 8, 6],
            [5, 8, 7, 6, 2, 1, 9, 4, 3],
            [6, 9, 3, 4, 7, 8, 5, 2, 1],
            [3, 7, 1, 8, 5, 6, 2, 9, 4],
            [9, 6, 8, 1, 4, 2, 3, 7, 5],
            [4, 2, 5, 3, 9, 7, 6, 1, 8],
            [2, 1, 4, 7, 6, 3, 8, 5, 9],
            [8, 3, 9, 2, 1, 5, 4, 6, 7],
            [7, 5, 6, 9, 8, 4, 1, 3, 2]
        ]
     
        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.length)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.length) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.assignCandidateLists()
        boardObj.solve()
        for (let r = 0; r < solution.length; r++) {
            for (let c = 0; c < solution.length; c++) {
                expect(boardObj.getBoard()[r][c].getValue()).toBe(solution[r][c])
            }
        }
    })
    it("getInvalidUserInputs() should return a list of tiles with an incorrect value", () => {
        let board = new Board()
        let values = [
            [8, 9, 0, 7, 4, 0, 1, 5, 0],
            [7, 0, 1, 0, 2, 0, 4, 8, 6],
            [0, 6, 0, 1, 3, 0, 0, 0, 0],
            [0, 1, 9, 0, 8, 3, 7, 4, 2],
            [2, 0, 7, 5, 0, 9, 6, 0, 0],
            [0, 0, 6, 0, 0, 4, 9, 0, 0],
            [9, 0, 3, 0, 0, 7, 0, 2, 1],
            [0, 2, 8, 3, 0, 0, 0, 7, 4],
            [1, 0, 0, 8, 5, 2, 0, 0, 9]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        let solution =
        [
            [8, 9, 2, 7, 4, 6, 1, 5, 3],
            [7, 3, 1, 9, 2, 5, 4, 8, 6],
            [4, 6, 5, 1, 3, 8, 2, 9, 7],
            [5, 1, 9, 6, 8, 3, 7, 4, 2],
            [2, 4, 7, 5, 1, 9, 6, 3, 8],
            [3, 8, 6, 2, 7, 4, 9, 1, 5],
            [9, 5, 3, 4, 6, 7, 8, 2, 1],
            [6, 2, 8, 3, 9, 1, 5, 7, 4],
            [1, 7, 4, 8, 5, 2, 3, 6, 9]
        ]
        board.setBoard(values);
        board.generateRelatedTiles()

        expect(board.getInvalidUserInputs()).toBe(undefined)

        board.solutions.push(solution)

        expect(board.getInvalidUserInputs().length).toBe(0)
        board.board[0][2].setValue(2)
        board.assignCandidateLists()
        expect(board.getInvalidUserInputs().length).toBe(0)
        board.board[0][2].setValue(3)
        expect(board.getInvalidUserInputs().length).toBe(1)
        board.board[2][0].setCandidateList([5])
        expect(board.getInvalidUserInputs().length).toBe(1)
        board.board[0][2].setValue(null)
        expect(board.getInvalidUserInputs().length).toBe(0)

    })
    it("validateCandidateLists() should return a list of tiles with an incorrect candidate list", () => {
        let board = new Board()
        let values = [
            [8, 9, 0, 7, 4, 0, 1, 5, 0],
            [7, 0, 1, 0, 2, 0, 4, 8, 6],
            [0, 6, 0, 1, 3, 0, 0, 0, 0],
            [0, 1, 9, 0, 8, 3, 7, 4, 2],
            [2, 0, 7, 5, 0, 9, 6, 0, 0],
            [0, 0, 6, 0, 0, 4, 9, 0, 0],
            [9, 0, 3, 0, 0, 7, 0, 2, 1],
            [0, 2, 8, 3, 0, 0, 0, 7, 4],
            [1, 0, 0, 8, 5, 2, 0, 0, 9]
        ]
        for (let r = 0; r < values.length; r++) {
            for (let c = 0; c < values.length; c++) {
                if (values[r][c] == 0) {
                    values[r][c] = new Tile(r, c, null, "", true, values.length);
                } else {
                    values[r][c] = new Tile(r, c, values[r][c], "", false, values.length);
                }
            }
        }
        let solution =
        [
            [8, 9, 2, 7, 4, 6, 1, 5, 3],
            [7, 3, 1, 9, 2, 5, 4, 8, 6],
            [4, 6, 5, 1, 3, 8, 2, 9, 7],
            [5, 1, 9, 6, 8, 3, 7, 4, 2],
            [2, 4, 7, 5, 1, 9, 6, 3, 8],
            [3, 8, 6, 2, 7, 4, 9, 1, 5],
            [9, 5, 3, 4, 6, 7, 8, 2, 1],
            [6, 2, 8, 3, 9, 1, 5, 7, 4],
            [1, 7, 4, 8, 5, 2, 3, 6, 9]
        ]
        board.setBoard(values);
        board.generateRelatedTiles()

        expect(board.validateCandidateLists()).toBe(undefined)

        board.solutions.push(solution)

        expect(board.validateCandidateLists().length).toBe(0)
        board.assignCandidateLists()
        board.board[2][0].setValue(5)
        expect(board.validateCandidateLists().length).toBe(0)
        board.board[0][2].setCandidateList([2, 4])
        expect(board.validateCandidateLists().length).toBe(0)
        board.board[0][2].setCandidateList([4])
        expect(board.validateCandidateLists().length).toBe(1);
        board.board[0][2].setCandidateList([])
        expect(board.validateCandidateLists().length).toBe(0)
    })
});
