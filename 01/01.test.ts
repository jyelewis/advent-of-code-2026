import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day01 } from "./01";

describe("day01", () => {
  const sampleInput = fs.readFileSync("01/example-input.txt").toString("utf-8");
  const input = fs.readFileSync("01/input.txt").toString("utf-8");

  it("01a sample input", () => {
    const answer = day01(sampleInput, false);
    assert.equal(answer, 186276);
  });

  it("01a input", () => {
    const answer = day01(input, false);
    assert.equal(answer, 558775350);
  });

  it("01b sample input", () => {
    const answer = day01(sampleInput, true);
    assert.equal(answer, 193050);
  });

  it("01b input", () => {
    const answer = day01(input, true);
    assert.equal(answer, 85599756);
  });
});
