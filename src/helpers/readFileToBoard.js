// This file contains methods for reading the uploaded files and turn its content into the relevant data for our program.
// Written by Abdulrahman

const fs = require("fs");
const {Tile} = require("../Tile")

function isNumber(char) {
    // Input: a char-type
    // Output: a boolean describing whether or not the passed char is an integer.
    return !isNaN(parseInt(char));
}
const isValidCharacter = (c)=> isNumber(c) || c=== "." || c === ";" // Input: a char-type | output: A boolean describing if the char contains a symbol we deem valid

const rawTextDataToBoard = (textData) =>{
    // Input: a string containing the content of an uploaded text file
    // Output: a 2D array containing the numbers from the file. The positionen is the same.
	let data = [];
    const rows = textData.trim().split(/\r?\n/);
    for (let i = 0; i < rows.length; i++) {
        const line = rows[i].split(";");
        let arr = [];
        if (i === 0) {
            if (line.length !== 2 || !isValidCharacter(line[0]) || !isValidCharacter(line[1])) 
                throw new Error("File not valid")
            continue
        }
        for (let j = 0; j < line.length; j++) {
            const chr = line[j]
            if (!isValidCharacter(chr)) {
                console.log(chr)
                console.log(isNumber())
                throw new Error("File is not Valid"+ chr)
            }
            if (line[j] === ".") arr.push(0);
            else arr.push(parseInt(chr));
        }
        data.push(arr);
    }
    return data;
}

const readFileToBoard = (path) => {
    // Input: a directory path to the file being uploaded
    // Output: a 2D array representing the file's sudoku board, with our tile class.
    try {
        const textData = fs.readFileSync(path, "utf8");
        let grid = rawTextDataToBoard(textData)
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid.length; c++) {
                if (grid[r][c] === 0)
                    grid[r][c] = new Tile(r, c, null, "", true, grid.length);
                else grid[r][c] = new Tile(r, c, grid[r][c], "", false, grid.length);
            }
        }
        return grid
    } catch (err) {
        console.log(err)
        throw new Error (err)
    }
};

const readSavedBoardTime= ()=>{
    // Returns the number (saved timestamp) from the file containing it.
    try {
        const textData = fs.readFileSync("data/savedGameTime.txt", "utf8");
        return textData
    }
    catch(err) {
        throw new Error (err)
    }
}

exports.rawTextDataToBoard = rawTextDataToBoard;
exports.readFileToBoard = readFileToBoard;
exports.readSavedBoardTime = readSavedBoardTime;