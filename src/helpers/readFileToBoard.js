const fs = require("fs");
const path = require("path");

const readFileToBoard = () => {
  let data = [];
  try {
    const textData = fs.readFileSync("src/data/Puzzle_6_01.dat", "utf8");
    const rows = textData.split(/\r?\n/);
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
  } catch (err) {
    console.error(err);
  }
  return data;
};

exports.readFileToBoard = readFileToBoard;