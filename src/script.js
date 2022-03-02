import  Tile from  "./Tile.js"

let grid = []

for (let r = 0; r<9; r++){
    grid[r] = [];
    for (let c = 0; c<9; c++){
        
        if (Math.round(Math.random()) === 1) 
            grid[r][c] = new Tile(r, c, null, "", "", true)
        else {
            const ran = Math.floor(Math.random()* (9 - 1) ) +1
            grid[r][c] = new Tile(r, c, ran, "", "", false)
        } 
    }
}

function getInputTiles(board) {
    let inputTilesList = []
    for (let r = 0; r<9; r++){
        for (let c = 0; c<9; c++){
            if (board[r][c].getIsTextfield())
                inputTilesList.push(board[r][c])
        }
    }
    return inputTilesList
}

function generateRelatedTiles(board) {
    for (let r = 0; r<9; r++){
        for (let c = 0; c<9; c++){
            let relatedTilesList = []
            for (let i=0; i<3; i++) {
                for (let l=0; l<3; l++) {
                    let boxRCoord = r - (r % (Math.sqrt(board.length))) + i
                    let boxCCoord = c - (c % (Math.sqrt(board.length))) + l

                    if (!(c === boxCCoord && r === boxRCoord)) 
                        relatedTilesList.push(board[boxRCoord][boxCCoord])
                }
            }

            for (let i=0; i<board.length; i++) {
                if (!((r == i) || relatedTilesList.includes(board[i][c])))
                    relatedTilesList.push(board[i][c])
                if (!((c == i) || relatedTilesList.includes(board[r][i])))
                    relatedTilesList.push(board[r][i])
            }
            board[r][c].setRelatedTiles(relatedTilesList)
        }
    }
}
generateRelatedTiles(grid)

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

function bruteforce(board) {
    let tiles = getInputTiles(board)
    for (let i=0; i<tiles.length; i++) {
        do {
            if (!(tiles[i].increaseValue())) {
                i -= 2
                break
            }
        } while (!(tiles[i].validValue()))
    }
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

//console.log(roughSizeOfObject(arr1[0]))
