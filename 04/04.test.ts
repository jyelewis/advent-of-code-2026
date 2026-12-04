import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day04 } from "./04";

describe("day04", () => {
  const sampleInputA = fs.readFileSync("04/example-input-a.txt").toString("utf-8");
  const sampleInputB = fs.readFileSync("04/example-input-b.txt").toString("utf-8");
  const input = fs.readFileSync("04/input.txt").toString("utf-8");

  it("04a sample input", () => {
    const { partA } = day04(sampleInputA);
    assert.equal(partA, 16);
  });

  it("04a input", () => {
    const { partA } = day04(input);
    assert.equal(partA, 8027);
  });

  it("04b sample input", () => {
    const { partB } = day04(sampleInputB);
    assert.equal(partB, 16);
  });

  it("04b input", () => {
    const { partB } = day04(input);
    assert.equal(partB, 1696);
  });
});
