const { Board } = require("./Board");
const {Tile} = require("./Tile.js");

describe("Board", () => {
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
        /*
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
        */

        for (let r = 0; r < board.length; r++){
            for (let c = 0; c < board.length; c++){
                if(board[r][c] === 0 ){
                    board[r][c] = new Tile(r, c, 0, "", true, board.lenght)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.lenght) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateListWithoutFillOneOptionTiles()
        
        
        expect(boardObj.getBoard()[0][3].getCandidateList()).toEqual(expect.arrayContaining([1,2,5]))
        expect(boardObj.getBoard()[0][4].getCandidateList()).toEqual(expect.arrayContaining([1,2,5,6,7]))
        expect(boardObj.getBoard()[0][5].getCandidateList()).toEqual(expect.arrayContaining([2,5,6,7]))
        /*
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,6,8,9]))
        */

        boardObj.nakedCandidatesPair()
        
        /*
        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,6,7]))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,6,7]))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3]))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))
        */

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
                    board[r][c] = new Tile(r, c, 0, "", true, board.lenght)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.lenght) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateListWithoutFillOneOptionTiles()

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,5,6,7,9]))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,5,6,7,9]))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3,5,8,9]))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,5,6,8,9]))

        boardObj.nakedCandidatesTriple()

        expect(boardObj.getBoard()[4][0].getCandidateList()).toEqual(expect.arrayContaining([4,6,7]))
        expect(boardObj.getBoard()[4][2].getCandidateList()).toEqual(expect.arrayContaining([1,6,7]))
        expect(boardObj.getBoard()[4][6].getCandidateList()).toEqual(expect.arrayContaining([1,3]))
        expect(boardObj.getBoard()[4][7].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))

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
                    board[r][c] = new Tile(r, c, 0, "", true, board.lenght)
                } else {
                    board[r][c] = new Tile(r, c, board[r][c], "", false, board.lenght) 
                }
            }
        }

        boardObj.setBoard(board)
        boardObj.generateRelatedTiles()

        boardObj.assignCandidateListWithoutFillOneOptionTiles()

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([1,2,4,5]))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,5,7]))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,5,6,7,8]))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4,6]))

        boardObj.nakedCandidatesQuads()

        expect(boardObj.getBoard()[0][1].getCandidateList()).toEqual(expect.arrayContaining([2,4]))
        expect(boardObj.getBoard()[0][2].getCandidateList()).toEqual(expect.arrayContaining([2,4,7]))
        expect(boardObj.getBoard()[1][2].getCandidateList()).toEqual(expect.arrayContaining([3,7]))
        expect(boardObj.getBoard()[2][2].getCandidateList()).toEqual(expect.arrayContaining([3,4]))

    })

})