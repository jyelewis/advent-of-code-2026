import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day03 } from "./03";

describe("day03", () => {
  const input = fs.readFileSync("03/input.txt").toString("utf-8");

  it("03 input", () => {
    const { partA, partB } = day03(input);
    assert.equal(partA, 405);
    assert.equal(partB, 2433);
  });
});
