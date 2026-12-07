import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import { day06 } from "./06";
import { Position } from "../utilities";

describe("day06", () => {
  const sampleInput = fs.readFileSync("06/example-input.txt").toString("utf-8");
  const input = fs.readFileSync("06/input.txt").toString("utf-8");

  it("06 sample input", () => {
    const { partA, partB } = day06(
      sampleInput,
      {
        1: new Position(11, 20),
        2: new Position(10, 22),
        3: new Position(12, 20),
      },
      "7",
    );
    assert.equal(partA, 6);
    assert.equal(partB, "12,22");
  });

  it("06 input", () => {
    const { partA, partB } = day06(
      input,
      {
        1: new Position(47, 30),
        2: new Position(29, 59),
        3: new Position(56, 35),
      },
      "2026",
    );
    assert.equal(partA, 930);
    assert.equal(partB, "32,44");
  });
});
