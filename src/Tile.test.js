/*
This file contains all of the JEST tests that are used to test all of the methods in the tile class.
Written by Peter
*/
const { Tile } = require("./Tile");

describe("Tile", () => {
	it("should return correct values", () => {
		const tile = new Tile(0, 0, 4, "1", true, 9);
		expect(tile.getValue()).toBe(4);
		expect(tile.getColumn()).toBe(0);
		expect(tile.getRow()).toBe(0);
		expect(tile.getBoardSize()).toBe(9);
		expect(tile.getNote()).toBe("1");
		expect(tile.getIsTextfield()).toBe(true);
		expect(tile.getCandidateList().length).toBe(0);
	});
	it("increaseValue() should increase its value to the next candidate", () => {
		const tile = new Tile(0, 0, null, "1", true, 9);
		tile.setCandidateList([5, 7])
		expect(tile.increaseValue()).toBeTruthy();
		expect(tile.getValue()).toBe(5);
		expect(tile.increaseValue()).toBeTruthy();
		expect(tile.getValue()).toBe(7);
		expect(tile.increaseValue()).toBeFalsy();
		expect(tile.getValue()).toBe(null)
	});
	it("isInSameRow() should set correct values", () => {
		const tile1 = new Tile(0, 0, 4, "1", true, 9);
		const tile2 = new Tile(0, 8, 5, "4", false, 9);
		const tile3 = new Tile(3, 3, 6, "4", false, 9);
		expect(tile1.isInSameRow(tile2)).toBeTruthy();
		expect(tile1.isInSameRow(tile3)).not.toBeTruthy();
	});
	it("isInSameColumn() should set correct values", () => {
		const tile1 = new Tile(1, 8, 4, "1", true, 9);
		const tile2 = new Tile(2, 8, 5, "4", false, 9);
		const tile3 = new Tile(3, 3, 6, "4", false, 9);
		expect(tile1.isInSameColumn(tile2)).toBeTruthy();
		expect(tile1.isInSameColumn(tile3)).not.toBeTruthy();
	});
	it("setValue() should set correct values", () => {
		const tile = new Tile(0, 0, 4, "1", true, 9);
		tile.setValue(3);
		expect(tile.getValue()).toBe(3);
	});
	it("isInSameBox() should retrun correct values", () => {
		const tile1 = new Tile(0, 0, 4, "1", true, 9);
		const tile2 = new Tile(2, 2, 3, "1", true, 9);
		const tile3 = new Tile(2, 3, 7, "1", true, 9);
		expect(tile1.isInSameBox(tile2)).toBeTruthy();
		expect(tile1.isInSameBox(tile3)).not.toBeTruthy();
	});
	it("validValue() should retrun correct values", () => {
		const tileWithZeroValue = new Tile(0, 3, 0, "1", true, 9);
		const tile1 = new Tile(0, 0, 4, "1", true, 9);
		const tile2 = new Tile(2, 2, 4, "1", true, 9);
		const tile3 = new Tile(1, 1, 7, "1", true, 9);
		expect(tileWithZeroValue.validValue()).toBeFalsy();
		tile1.setRelatedTiles([tile2]);
		expect(tile1.validValue()).not.toBeTruthy();
		tile1.setRelatedTiles([tile3]);
		expect(tile1.validValue()).toBeTruthy();
	});
	it("setCandidateList() should set correct values", () => {
		const tile = new Tile(0, 0, 4, "1", true, 9);
		tile.setCandidateList([4, 9]);
		expect(tile.getCandidateList()).toMatchObject([4, 9]);
	});
	it("setRelatedTiles() should set correct values", () => {
		const tile = new Tile(0, 0, 4, "1", true, 9);

		tile.setRelatedTiles([
			new Tile(0, 1, 6, "1", true, 9),
			new Tile(0, 3, 2, "1", true, 9),
		]);
		expect(tile.getRelatedTiles()).toMatchObject([
			{
				value: 6,
				note: "1",
				candidates: [],
				r: 0,
				c: 1,
				relatedTiles: null,
				isTextfield: true,
				boardSize: 9,
			},
			{
				value: 2,
				note: "1",
				candidates: [],
				r: 0,
				c: 3,
				relatedTiles: null,
				isTextfield: true,
				boardSize: 9,
			},
		]);
		expect(tile.getRelatedTiles().length).toBe(2);
	});
	it("setUserValue() should set the uservalue to the argument passed to the function", () => {
		const t = new Tile(0, 0, null, "", true, null)
        expect(t.getUserValue()).toBe(null)
        t.setUserValue(7)
        expect(t.getUserValue()).toBe(7)
        t.setUserValue(3)
        expect(t.getUserValue()).toBe(3)
	})
});
