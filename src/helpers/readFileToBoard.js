const fs = require("fs");
const {Tile} = require("../Tile")
const rawTextDataToBoard = (textData) =>{
	let data = [];
    const rows = textData.trim().split(/\r?\n/);
    for (let i = 0; i < rows.length; i++) {
        if (i === 0) continue;
        let arr = [];
        const line = rows[i].split(";");
        for (let j = 0; j < line.length; j++) {
            if (line[j] === ".") {
                arr.push(0);
            } else {
                arr.push(parseInt(line[j]));
            }
        }
        data.push(arr);
    }
    return data;
}

const readFileToBoard = (path) => {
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
        throw new Error (err)
    }
};

const readSavedBoardTime= ()=>{
    try {
        const textData = fs.readFileSync("src/data/savedGameTime.txt", "utf8");
        return textData
    }
    catch(err) {
        throw new Error (err)
    }
}

exports.rawTextDataToBoard = rawTextDataToBoard;
exports.readFileToBoard = readFileToBoard;
exports.readSavedBoardTime = readSavedBoardTime;