// This file contains the backend code for the game-page (the one with the sudoku board)
// Written by Abdulrahman

const { Board } = require("../../Board");
const { UI } = require("../../UI.js");
const { readFileToBoardContinue } = require("../../helpers/readFileToBoardContinue.js");
const { readFileToBoard, readSavedBoardTime } = require("../../helpers/readFileToBoard.js");

const board = new Board();
let gameCreationMode = sessionStorage.getItem("GameCreationMode")
let ui;

const handleNewGame = ()=>{
    // Setup for when a new game is made
    board.generateBoard(sessionStorage.getItem('difficulty'), sessionStorage.getItem('boardSize'));
    ui = new UI(board)
    ui.display()
    ui.fadeOutLoadingScreen()
}

const handleContinueGame =() =>{
    // Setup for when a game is continued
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
    // Setup for when a game is loaded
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
    // Switch for choosing the user choosen setup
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
