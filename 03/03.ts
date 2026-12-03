export function day03(input: string) {
  const grid = input.toGrid();

  let numStraightSquares = 0; // part a
  let numAllSquares = 0; // part b

  // for each top-left corner tree
  for (const tl of grid.positions.filter((p) => p.value === "#")) {
    // trial every other tree as a top-right candidate
    for (const tr of grid.positions.filter((p) => !p.equals(tl) && p.value === "#")) {
      // use the distance & angle between these two trees to find the other corners of our potential square
      const dx = tr.x - tl.x;
      const dy = tr.y - tl.y;

      // trust me bro (proof is written on scrap paper)
      const bl = tl.moveOrNull(new Direction(-dy, dx));
      const br = tl.moveOrNull(new Direction(dx - dy, dy + dx));

      // our tl & tr corners are already trees, so if bl & br are then we have a valid (potentially rotated) square!
      if (bl?.value === "#" && br?.value === "#") {
        numAllSquares++;

        // part a only cares about the square squares
        if (dx === 0 || dy === 0) {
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
