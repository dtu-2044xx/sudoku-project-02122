// This file contains methods for getting a passed tile object's coordinates (letter-number)
// Written by Abdulrahman and Peter

const getTileColumnName=(tile)=>{
    try {
        return tile.getColumn() + 1
    } catch (e) {
        return tile + 1
    }
}
const getTileRowName=(tile)=>{
    const alphabet = Array.from(Array(26)).map((e, i) => i + 65).map((x) => String.fromCharCode(x))
    let index
    try {
        index = tile.getRow()
    } catch(e) {
        index = tile
    }
    return index < 26 ? alphabet[index] : alphabet[Math.floor(index / 26) - 1] + alphabet[index % 26]
}

exports.getTileRowName = getTileRowName;
exports.getTileColumnName = getTileColumnName;