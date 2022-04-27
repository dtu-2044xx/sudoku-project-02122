const { systemPreferences } = require("electron");
const { Board } = require("./Board");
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
        boardObj.randomValidBoard();
        expect(boardObj.checkBoard()).toBeTruthy();
    });
    it("generateBoard(): should remove a certain amount of numbers from a filled out board.", () => {
        var boardObj = new Board();
        boardObj.generateBoard("easy");
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null) nullCount++
            }
        }
        expect(nullCount).toBe(board.length*board.length-30);
        boardObj = new Board();
        boardObj.generateBoard("medium");
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null) nullCount++
            }
        }
        expect(nullCount).toBe(board.length*board.length-25);
        boardObj = new Board();
        boardObj.generateBoard("hard");
        var board = boardObj.getBoard();
        var nullCount = 0;
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board.length; c++) {
                if (board[r][c].getValue() === null) nullCount++
            }
        }
        expect(nullCount).toBe(board.length*board.length-17);
    });
    it("getInputTiles(): should return all tiles that the user can change.", () => {
        var boardObj = new Board();
        boardObj.generateBoard("easy");
        var board = boardObj.getBoard();
        var inputTilesOutput = boardObj.getInputTiles();
        expect(inputTilesOutput.length).toBe(board.length*board.length-30);
        inputTilesOutput.forEach(tile => expect(tile.getIsTextfield()).toBeTruthy());
    });
    it("constructor(): should initialize the board and solution variables to an empty list", () => {
        var boardObj = new Board();
        expect(boardObj.getBoard().length).toBe(0);
        expect(boardObj.getSolutions().length).toBe(0);
    });
    it("bruteforce(): should find a solution to a board, by trying all possible combinations, with backtracking.", () => {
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
        boardObj.setBoard(board);
        boardObj.generateRelatedTiles();
        boardObj.bruteforce(true)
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
            }
        }
    });
});