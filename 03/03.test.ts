import { describe, it } from "node:test";
import fs from "fs";
import assert from "node:assert";
import "../utilities";
import { day03a, day03b } from "./03";

describe("day03", () => {
  const input = fs.readFileSync("03/input.txt").toString("utf-8");

  it("03a input", () => {
    const answer = day03a(input);
    assert.equal(answer, 405);
  });

  it("03b input", () => {
    const answer = day03b(input);
    assert.equal(answer, 2433);
  });
});
