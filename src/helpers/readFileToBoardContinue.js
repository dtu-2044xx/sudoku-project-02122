// This file contains methods for loading a saved game.
// Primarily written by Peter and Abdulrahman

const { Tile } = require("../Tile.js")
const fs = require("fs");
const path = require("path");

const readFileToBoardContinue = () => {
	// Reads the saved-game file and turns the test into a 2D array of tile objects. 
    let grid
	try {
		const textData = fs.readFileSync("data/savedGame.dat", "utf8");
		const rows = textData.split(/\r?\n/);
		let boardSize = Math.sqrt(rows.length - 1)
		if (boardSize != parseInt(boardSize)) {
            console.log("WARNING: boardSize is not an int")
        }

		grid = new Array(boardSize)
		for (let i = 0; i < boardSize; i++){
				grid[i] = new Array(boardSize)
        }
		for (let row = 0; row < boardSize; row++){
			for(let column = 0; column < boardSize; column++){
                let object = JSON.parse(rows[row * boardSize + column])
				grid[row][column] = new Tile(object.r, object.c, object.value, object.note, object.isTextfield, object.boardSize)
                grid[row][column].setUserValue(object.userValue)
				grid[row][column].setCandidateList(object.candidates)
			}
		}
	} catch (err) {
		console.error(err);
	}
	return grid;
};

exports.readFileToBoardContinue = readFileToBoardContinue