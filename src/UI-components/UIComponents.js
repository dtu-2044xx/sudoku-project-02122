
const gridInputField = (attributes)=>{
    const inputFieldNode = document.createElement("textarea")
    Object.keys(attributes).map(attribute=>{
        if (attribute === "className")
            inputFieldNode.setAttribute("class", attributes["className"])
        else 
            inputFieldNode.setAttribute(attribute, attributes[attribute])
    })
    return inputFieldNode

}

const gridTextField = (attributes)=>{
    const textFieldNode = document.createElement("div")
    Object.keys(attributes).map(attribute=>{
        if (attribute === "className")
            textFieldNode.setAttribute("class", attributes["className"])
        else 
            textFieldNode.setAttribute(attribute, attributes[attribute])
    })
    return textFieldNode
}

exports.gridInputField = gridInputField;
exports.gridTextField = gridTextField;