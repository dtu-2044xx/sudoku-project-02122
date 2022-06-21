const fs = require("fs");

const writeStringToFile = (stringContent)=>{
    try {
        fs.writeFileSync('data/uploadedFileData.dat', stringContent)
    } 
    catch (err) {
        throw new Error(err)
    }
}

const writeBoardToFile = (board) =>{
    if (!fs.existsSync('./data')) fs.mkdirSync('./data')
    let fileData = ""
    const boardGame = board.getBoard()
    const fileName = "data/savedGame.dat"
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
        fs.writeFileSync(fileName, fileData) 
    } catch (err) {
        throw new Error(err)
    }
}
const writeTimeToFile = (time) => {
    try {
        fs.writeFileSync('data/savedGameTime.txt', time.toString())
    } 
    catch (err) {
        throw new Error(err)
    }
}
exports.writeTimeToFile = writeTimeToFile;
exports.writeBoardToFile = writeBoardToFile;
exports.writeStringToFile = writeStringToFile;
