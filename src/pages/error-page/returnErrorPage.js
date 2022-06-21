
fetch(`https://api.giphy.com/v1/gifs/search?api_key=AiH37lcGcrES9qxmWGo0vIA2Ed3VuDN5&q=error&limit=50`)
.then(res=> res.json())
.then(data=> {    
    const r = Math.floor(Math.random() *51);
    const giphUrl= data.data[r]["images"]["original"]["url"]
    document.getElementById("gif-wrapper").innerHTML = 
 `<img src="${giphUrl}" width="580" height="580">`
}
)
.catch(err=> console.log(err))
