import { describe, it } from "node:test";
import assert from "node:assert";
import { Direction } from "./Direction";

describe("Direction", () => {
  describe("rotate90CW", () => {
    it("should rotate UP to RIGHT", () => {
      assert.deepStrictEqual(Direction.UP.rotate90CW(), Direction.RIGHT);
    });
    it("should rotate RIGHT to DOWN", () => {
      assert.deepStrictEqual(Direction.RIGHT.rotate90CW(), Direction.DOWN);
    });
    it("should rotate DOWN to LEFT", () => {
      assert.deepStrictEqual(Direction.DOWN.rotate90CW(), Direction.LEFT);
    });
    it("should rotate LEFT to UP", () => {
      assert.deepStrictEqual(Direction.LEFT.rotate90CW(), Direction.UP);
    });
    it("should rotate non-cardinal directions", () => {
      const dir = new Direction(-1, -1);
      const rotated = dir.rotate90CW();
      assert.deepStrictEqual(rotated.dx, 1);
      assert.deepStrictEqual(rotated.dy, -1);
    });
  });

  describe("rotate90CCW", () => {
    it("should rotate UP to LEFT", () => {
      assert.deepStrictEqual(Direction.UP.rotate90CCW(), Direction.LEFT);
    });
    it("should rotate LEFT to DOWN", () => {
      assert.deepStrictEqual(Direction.LEFT.rotate90CCW(), Direction.DOWN);
    });
    it("should rotate DOWN to RIGHT", () => {
      assert.deepStrictEqual(Direction.DOWN.rotate90CCW(), Direction.RIGHT);
    });
    it("should rotate RIGHT to UP", () => {
      assert.deepStrictEqual(Direction.RIGHT.rotate90CCW(), Direction.UP);
    });
    it("should rotate non-cardinal directions", () => {
      const dir = new Direction(1, -1);
      const rotated = dir.rotate90CCW();
      assert.deepStrictEqual(rotated.dx, -1);
      assert.deepStrictEqual(rotated.dy, -1);
    });
  });

  describe("rotate180", () => {
    it("should rotate UP to DOWN", () => {
      assert.deepStrictEqual(Direction.UP.rotate180(), Direction.DOWN);
    });
    it("should rotate LEFT to RIGHT", () => {
      assert.deepStrictEqual(Direction.LEFT.rotate180(), Direction.RIGHT);
    });
    it("should rotate DOWN to UP", () => {
      assert.deepStrictEqual(Direction.DOWN.rotate180(), Direction.UP);
    });
    it("should rotate RIGHT to LEFT", () => {
      assert.deepStrictEqual(Direction.RIGHT.rotate180(), Direction.LEFT);
    });
    it("should rotate non-cardinal directions", () => {
      const dir = new Direction(5, -3);
      const rotated = dir.rotate180();
      assert.deepStrictEqual(rotated.dx, -5);
      assert.deepStrictEqual(rotated.dy, 3);
    });
  });

  describe("Other stuff", () => {
    it("Doesn't allow 0,0 directions", () => {
      assert.throws(() => new Direction(0, 0));
    });

    it("Checks equality", () => {
      const d1 = new Direction(1, 2);
      const d2 = new Direction(1, 2);
      const d3 = new Direction(2, 1);

      assert.equal(d1.equals(d2), true);
      assert.equal(d2.equals(d1), true);
      assert.equal(d1.equals(d3), false);
    });

    it("Generates keys", () => {
      const d1 = new Direction(1, 2);
      const d2 = new Direction(2, 1);
      const d3 = new Direction(-5, 16);

      assert.equal(d1.key, "1,2");
      assert.equal(d2.key, "2,1");
      assert.equal(d3.key, "-5,16");
    });
  });

  describe("Constants", () => {
    it("Cardinals", () => {
      assert.notEqual(Direction.UP, undefined);
      assert.notEqual(Direction.DOWN, undefined);
      assert.notEqual(Direction.LEFT, undefined);
      assert.notEqual(Direction.RIGHT, undefined);
    });

    it("NSEW", () => {
      assert.notEqual(Direction.NORTH, undefined);
      assert.notEqual(Direction.SOUTH, undefined);
      assert.notEqual(Direction.EAST, undefined);
      assert.notEqual(Direction.WEST, undefined);
    });

    it("Diagonals", () => {
      assert.notEqual(Direction.UP_LEFT, undefined);
      assert.notEqual(Direction.UP_RIGHT, undefined);
      assert.notEqual(Direction.DOWN_LEFT, undefined);
      assert.notEqual(Direction.DOWN_RIGHT, undefined);
    });

    it("preset groups", () => {
      assert.equal(Direction.CARDINAL.length, 4);
      assert.equal(Direction.DIAGONAL.length, 4);
      assert.equal(Direction.ALL.length, 8);
    });
  });
});
