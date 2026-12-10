import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day10 } from "./10";

describe("day10", () => {
  const sampleInput = fs.readFileSync("10/example-input.txt").toString("utf-8");
  const inputTrunc = fs.readFileSync("10/input-trunc.txt").toString("utf-8");
  const input = fs.readFileSync("10/input.txt").toString("utf-8");

  it("10 sample input", () => {
    const { partA, partB } = day10(sampleInput);
    assert.equal(partA, 48384);
    assert.equal(partB, 11424);
  });

  it("10 input", () => {
    const { partA, partB } = day10(input);
    assert.equal(partA, 56958648320);
    assert.equal(partB, 1061886400);
  });

  it("10b input-trunc", () => {
    const { partA, partB } = day10(inputTrunc);
    assert.equal(partA, 64);
    assert.equal(partB, 31);
  });
});
