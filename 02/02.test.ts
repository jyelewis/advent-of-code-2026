import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day02a, day02b } from "./02";

describe("day02", () => {
  const sampleInput = fs.readFileSync("02/example-input.txt").toString("utf-8");
  const input = fs.readFileSync("02/input.txt").toString("utf-8");

  it("02a sample input", () => {
    const answer = day02a(sampleInput);
    assert.equal(answer, 16);
  });

  it("02a input", () => {
    const answer = day02a(input);
    assert.equal(answer, 3270);
  });

  it("02b sample input", () => {
    const answer = day02b(sampleInput);
    assert.equal(answer, 25);
  });

  it("02b input", () => {
    const answer = day02b(input);
    assert.equal(answer, 5431);
  });
});
