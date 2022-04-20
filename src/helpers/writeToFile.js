const fs = require("fs");

const writeStringToFile = (stringContent)=>{
    try {
        fs.writeFileSync('src/data/uploadedFileData.dat', stringContent)
    } 
    catch (err) {
        console.error(err)
    }
}

exports.writeStringToFile = writeStringToFile;
