const fs = require("fs");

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
    console.log(textData)
    return rawTextDataToBoard(textData)
  } catch (err) {
    throw new Error ("Error reading file")
  }
};

exports.rawTextDataToBoard = rawTextDataToBoard;
exports.readFileToBoard = readFileToBoard;