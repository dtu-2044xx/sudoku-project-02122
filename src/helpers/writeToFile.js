const fs = require("fs");

const writeStringToFile = (stringContent)=>{
    try {
        fs.writeFileSync('src/data/uploadedFileData.dat', stringContent)
    } 
    catch (err) {
        console.error(err)
    }
}

const writeBoardToFile = (board) =>{
    let fileData = ""
    const boardGame = board.getBoard()
    for (let r = 0; r < boardGame.length; r++){
        for (let c = 0; c < boardGame.length; c++){
            fileData += JSON.stringify( boardGame[r][c], function( key, value) {
                if(key == 'relatedTiles') { return 0;}
                else {return value;}
            })
            fileData += "\n"
        }
    }
    try {
        fs.writeFileSync('src/data/savedGame.dat', fileData)
    } 
    catch (err) {
        throw new Error(err)
    }
}
const writeTimeToFile = (time) => {
    try {
        fs.writeFileSync('src/data/savedGameTime.txt', time.toString())
    } 
    catch (err) {
        console.error(err)
    }
}
exports.writeTimeToFile = writeTimeToFile;
exports.writeBoardToFile = writeBoardToFile;
exports.writeStringToFile = writeStringToFile;
