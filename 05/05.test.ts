import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day05a, day05b } from "./05";

describe("day05", () => {
  const sampleInput = fs.readFileSync("05/example-input.txt").toString("utf-8");
  const input = fs.readFileSync("05/input.txt").toString("utf-8");

  it("05a sample input", () => {
    const answer = day05a(sampleInput);
    assert.equal(answer, 4268);
  });

  it("05a input", () => {
    const answer = day05a(input);
    assert.equal(answer, 26802);
  });

  it("05b sample input", () => {
    const answer = day05b(sampleInput);
    // [ 999, 891, 49, 99, 143, 9 ] ???
    // got 728966663 uncached
    assert.equal(answer, 35332647);
  });

  it("05b input", () => {
    const answer = day05b(input);
    // not 1302486012
    assert.equal(answer, 38501760);
  });
});
