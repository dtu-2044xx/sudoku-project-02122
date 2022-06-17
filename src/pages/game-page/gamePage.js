const { Board } = require("../../Board");
const { UI } = require("../../UI.js");
const { readFileToBoardContinue } = require("../../helpers/readFileToBoardContinue.js");
const { readFileToBoard, readSavedBoardTime } = require("../../helpers/readFileToBoard.js");


const board = new Board();
let gameCreationMode = sessionStorage.getItem("GameCreationMode")
let ui;

const handleNewGame = ()=>{
    board.generateBoard(sessionStorage.getItem('difficulty'), sessionStorage.getItem('boardSize'));
    ui = new UI(board)
}
const handleContinueGame =() =>{
    board.setBoard(readFileToBoardContinue())
    ui = new UI(board, readSavedBoardTime())
}
const handleLoadGame =() =>{
    board.setBoard(readFileToBoard("src/data/uploadedFileData.dat"))
    ui = new UI(board)
}

switch (gameCreationMode) {
    case "New Game":
        handleNewGame()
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

ui.display()
ui.fadeOutLoadingScreen()