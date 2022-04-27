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
                board[r][c] = new Tile(r, c, board[r][c], "", true, board.length);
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
        expect(boardObj.getBoard().length).toBe(0);
    });

    it("test1", () => {
        const board = new Board();
        board.generateBoard("easy");
        expect(board.initialBoardValidation()).toBeTruthy();
    })

    it("nakedCandidatesPair", () => {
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

        boardObj.assignCandidateListWithoutFillOneOptionTiles()        
        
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
        
        boardObj.nakedCandidatesPair()
        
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
    
    it("nakedCandidatesTriple", () => {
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

        boardObj.assignCandidateListWithoutFillOneOptionTiles()

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,5,6,7,9]))
        expect([4,5,6,7,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][0].getCandidateList()))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,5,6,7,9]))
        expect([1,5,6,7,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][2].getCandidateList()))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3,5,8,9]))
        expect([1,3,5,8,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][6].getCandidateList()))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,6,8,9]))
        expect([3,4,5,6,8,9]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][7].getCandidateList()))

        boardObj.nakedCandidatesTriple()

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,6,7]))
        expect([4,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][0].getCandidateList()))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,6,7]))
        expect([1,6,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][2].getCandidateList()))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3]))
        expect([1,3]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][6].getCandidateList()))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))
        expect([3,4,6]).toEqual(expect.arrayContaining(boardObj.getBoard()[4][7].getCandidateList()))

    })

    it("nakedCandidatesQuads", () => {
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

        boardObj.assignCandidateListWithoutFillOneOptionTiles()

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([1,2,4,5]))
        expect([1,2,4,5]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][1].getCandidateList()))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,5,7]))
        expect([2,4,5,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][2].getCandidateList()))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,5,6,7,8]))
        expect([3,5,6,7,8]).toEqual(expect.arrayContaining(boardObj.getBoard()[1][2].getCandidateList()))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))
        expect([3,4,6]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][2].getCandidateList()))

        boardObj.nakedCandidatesQuads()

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([2,4]))
        expect([2,4]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][1].getCandidateList()))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,7]))
        expect([2,4,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[0][2].getCandidateList()))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,7]))
        expect([3,7]).toEqual(expect.arrayContaining(boardObj.getBoard()[1][2].getCandidateList()))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4]))
        expect([3,4]).toEqual(expect.arrayContaining(boardObj.getBoard()[2][2].getCandidateList()))

    })
    
});

