

const getColumnNames = (boardSize) =>{
    return Array.from({length: boardSize}, (_, i) => i + 1)
}
const getRowNames = (boardSize) =>{
    const alphabet = Array.from(Array(26)).map((e, i) => i + 65).map((x) => String.fromCharCode(x))
    const repeated = [].concat(...Array.from({ length: Math.ceil(boardSize/26) }, () => alphabet));
    let newArr = []
    for (let i = 0; i<boardSize; i++){
        if (i < 26) newArr[i] =  repeated[i]
        else newArr[i]= repeated[Math.floor(i/26-1)] +  repeated[i - 26] 
    }
    return newArr
}
const getTileColumnName=(index, _)=>{
    return index+1
}
const getTileRowName=(index, size)=>{
    return getRowNames(size)[index]
}

exports.getRowNames = getRowNames;
exports.getColumnNames = getColumnNames;
exports.getTileRowName = getTileRowName;
exports.getTileColumnName = getTileColumnName;