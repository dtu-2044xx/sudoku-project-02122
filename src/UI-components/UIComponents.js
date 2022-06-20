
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

const feedbackBanner = (feedbackTex, type)=>{
    const wrapper = document.createElement('div')
    // const icon = type === "success" ? `<i class="fa-regular fa-circle-check"></i>` : ``
    wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible fade show" role="alert">`,
        // icon,
        feedbackTex,
        // `<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>`,
      `</div>`
    ].join('')

    return wrapper
}

exports.gridInputField = gridInputField;
exports.gridTextField = gridTextField;
exports.feedbackBanner = feedbackBanner;