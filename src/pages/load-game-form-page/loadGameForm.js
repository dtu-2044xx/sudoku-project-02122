const { writeStringToFile } = require("../../helpers/writeToFile")
const fileInput = document.getElementById('file-input');

try{
    fileInput.addEventListener("change",(e)=>{
        const reader = new FileReader()
        reader.onload = ()=>{
            console.log(reader.result)
            writeStringToFile(reader.result)
            window.location.replace("../game-page/index.html");

        }
        reader.readAsText(fileInput.files[0])
    })
}
catch (err) {console.log(err)}
