import { describe, it } from "node:test";
import assert from "node:assert";
import "../utilities";
import { day08 } from "./08";

describe("day08", () => {
  it("08a sample input", () => {
    const answer = day08("abcde", 60, 8);
    assert.equal(answer, "dceacbed");
  });

  it("08a input", () => {
    const answer = day08("nbwqgjfk", 1309, 16);
    assert.equal(answer, "jgbgqwfjgqnkfwbg");
  });

  it("08b sample input", () => {
    const answer = day08("abcde", 60 + 100000000000000, 8);
    assert.equal(answer, "edebcaac");
  });

  it("08b input", () => {
    const answer = day08("nbwqgjfk", 1309 + 100000000000000, 16);
    assert.equal(answer, "kfjqgbwnkffwqgbw");
  });
});
