export function day03a(input: string) {
  const grid = input.toGrid();

  return (
    grid.positions
      // for each tree, check if it is the top-left of a valid square
      .filter((p) => p.value === "#")
      .map((tl) => {
        // check every square size between 1 and the edge of our grid
        const maxSquareSize = Math.min(grid.width - tl.x - 1, grid.height - tl.y - 1);
        return range(1, maxSquareSize).count((squareSize) => {
          // make a square from our top-left & square size
          const tr = tl.move(Direction.RIGHT, squareSize);
          const br = tl.move(Direction.DOWN_RIGHT, squareSize);
          const bl = tl.move(Direction.DOWN, squareSize);

          // check we have a tree in all 4 corners
          return tr.value === "#" && br.value === "#" && bl.value === "#";
        });
      })
      .sum()
  );
}

export function day03b(input: string) {
  const grid = input.toGrid();
  let numSquares = 0;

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
        numSquares++;
      }
    }
  }

  // jank but because we trial every rotation we end up counting each square 4 times (for each orientation)
  return numSquares / 4;
}
