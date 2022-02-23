import  Tile from  "./Tile.js"

let grid = []

for (let i = 0; i<9; i++){
    grid[i] = [];
    for (let j = 0; j<9; j++){

        if ( Math.round(Math.random()) === 1) 
            grid[i][j] = new Tile(j, i, null, "", "")
            else{
            const ran = Math.floor(Math.random()* (9 - 1) ) +1
            grid[i][j] = new Tile(j, i, ran, "", "")
        } 
    }
}

let gridWrapper = document.getElementById("grid-wrapper");
for (let i = 0; i<9; i++){
    for (let j = 0; j<9; j++){
        if (grid[i][j].getValue()===null)
            gridWrapper.insertAdjacentHTML("beforeend", `<input value="" type="text"/>`)
        else {
            gridWrapper.insertAdjacentHTML("beforeend", `<span>${grid[i][j].getValue()}</span>`)
        }
    }
    gridWrapper.insertAdjacentHTML("beforeend", `<br/>`)
}

function roughSizeOfObject( object ) {

    var objectList = [];
    var stack = [ object ];
    var bytes = 0;

    while ( stack.length ) {
        var value = stack.pop();

        if ( typeof value === 'boolean' ) {
            bytes += 4;
        }
        else if ( typeof value === 'string' ) {
            bytes += value.length * 2;
        }
        else if ( typeof value === 'number' ) {
            bytes += 8;
        }
        else if
        (
            typeof value === 'object'
            && objectList.indexOf( value ) === -1
        )
        {
            objectList.push( value );

            for( var i in value ) {
                stack.push( value[ i ] );
            }
        }
    }
    return bytes;
}

console.log(roughSizeOfObject(arr1[0]))
