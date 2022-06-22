// This file contains backend code for some of the UI elements in the game page'¨
// Written by Abdulrahman

// A tile the user can write in 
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

// A tile the user can't write in. A tile that has a number from the beginning of the game.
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

// A banner for providing feedback to the player
const feedbackBanner = (feedbackTex, type)=>{
    const wrapper = document.createElement('div')
    wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
        feedbackTex,
      `</div>`
    ].join('')

    return wrapper
}

exports.gridInputField = gridInputField;
exports.gridTextField = gridTextField;
exports.feedbackBanner = feedbackBanner;