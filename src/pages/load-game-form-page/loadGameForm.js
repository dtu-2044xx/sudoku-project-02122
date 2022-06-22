// Backend for the choose file to load page
// Written by Abdulrahman

const { writeStringToFile } = require("../../helpers/writeToFile")
const fileInput = document.getElementById('file-input');

try{
    // Reads the choosen file and goes to the game page if succesfull. Otherwise it goes to an error page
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
