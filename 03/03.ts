export function day03(input: string) {
  const trees = input.toGrid().positions.filter((p) => p.value === "#");

  let numStraightSquares = 0; // part a
  let numAllSquares = 0; // part b

  // for each top-left corner tree
  for (const tl of trees) {
    // trial every other tree as a top-right candidate
    for (const tr of trees.filter((tr) => tr !== tl)) {
      // use the distance & angle between these two trees to find the other corners of our potential square
      const dir = new Direction(tr.x - tl.x, tr.y - tl.y);

      // look downwards from our tl & tr positions, do we have bl & br there?
      const bl = tl.moveOrNull(dir.rotate90CW());
      const br = tr.moveOrNull(dir.rotate90CW());

      // our tl & tr corners are already trees, so if bl & br are then we have a valid (potentially rotated) square!
      if (bl?.value === "#" && br?.value === "#") {
        numAllSquares++;

        // part a only cares about the square squares
        if (dir.isStraight) {
          numStraightSquares++;
        }
      }
    }
  }

  // jank but because we trial every rotation we end up counting each square 4 times (for each orientation)
  return {
    partA: numStraightSquares / 4,
    partB: numAllSquares / 4,
  };
}
