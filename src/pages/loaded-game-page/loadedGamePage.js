const { Tile } = require("../../Tile");
const { Board } = require("../../Board");
const { readFileToBoard } = require("../../helpers/readFileToBoard.js");


const grid = readFileToBoard("src/data/uploadedFileData.dat");

for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid.length; c++) {
      if (grid[r][c] === 0)
        grid[r][c] = new Tile(r, c, null, "", true, grid.length);
      else grid[r][c] = new Tile(r, c, grid[r][c], "", false, grid.length);
    }
  }
  
  function displayBoard() {
    const board = new Board();
    board.setBoard(grid)
    board.generateRelatedTiles();
    let gridWrapper = document.getElementById("grid-wrapper");
    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid.length; j++) {
        if (board.getBoard()[i][j].getValue() === null)
          gridWrapper.insertAdjacentHTML(
            "beforeend",
            `<input value="" type="text"/>`
          );
        else {
          gridWrapper.insertAdjacentHTML(
            "beforeend",
            `<span>${board.getBoard()[i][j].getValue()}</span>`
          );
        }
      }
      gridWrapper.insertAdjacentHTML("beforeend", `<br/>`);
    }
    let btn = document.getElementById("solveForMe");
    btn.addEventListener("click", () => {
      board.bruteforce(true);
      displayBoard();
    });
  }
  displayBoard();
  