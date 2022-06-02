const { Board } = require("../../Board");
const { UI } = require("../../UI.js");
const { readFileToBoardContinue } = require("../../helpers/readFileToBoardContinue.js");
const { readFileToBoard } = require("../../helpers/readFileToBoard.js");


const board = new Board();
let gameCreationMode = sessionStorage.getItem("GameCreationMode")

const handleContinueGame =() =>{
    board.setBoard(readFileToBoardContinue())
    board.generateRelatedTiles()
}
const handleLoadGame =() =>{
    board.setBoard(readFileToBoard("src/data/uploadedFileData.dat"))
    board.generateRelatedTiles()
}


switch (gameCreationMode) {
    case "New Game":
        board.generateBoard(sessionStorage.getItem('difficulty'));
        break;
    case "Continue Game":
        handleContinueGame()
        break;
    case "Load Game":
        handleLoadGame()
        break;
    default: 
    throw new Error("Error while loading page :/")
}
const ui = new UI(board)
ui.display()