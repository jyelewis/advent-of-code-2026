import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day07 } from "./07";

describe("day07", () => {
  const input = fs.readFileSync("07/input.txt").toString("utf-8");

  it("07 input", () => {
    const { partA, partB } = day07(input);
    assert.equal(partA, "10495,13511");
    assert.equal(partB, "14259,14236");
  });
});
