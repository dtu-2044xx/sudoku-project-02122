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
    ui.display()
    ui.fadeOutLoadingScreen()
}
const handleContinueGame =() =>{
    try{
        const rawLoadedBoard = readSavedBoardTime()
        board.setBoard(readFileToBoardContinue())
        ui = new UI(board, rawLoadedBoard)
        ui.display()
        ui.fadeOutLoadingScreen()
    }catch(err) {
        window.location.replace("../error-page/index.html")
    }
}
const handleLoadGame =() =>{
    try{
        const rawLoadedBoard = readFileToBoard("data/uploadedFileData.dat")
        board.setBoard(rawLoadedBoard)
        ui = new UI(board)
        ui.display()
        ui.fadeOutLoadingScreen()
    }catch(err){
        window.location.replace("../error-page/index.html")
    }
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

