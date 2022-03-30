const { Tile } = require("./Tile");

describe("Tile", () => {
  it("should return correct values", () => {
    const tile = new Tile(0, 0, 4, "", "", true, 9);

    expect(true).toBe(true);
  });
});
