import { Direction, Position, range } from "../utilities";
import assert from "node:assert";

export function day03a(input: string) {
  const grid = input.toGrid();
  const debugGrid = input.toGrid();

  let numTrees = 0;

  // for each top left corner tree
  for (const tl of grid.positions.filter((p) => p.value === "#")) {
    const tlX = tl.x;
    const tlY = tl.y;

    // from here to the right edge
    for (const brX of range(tl.x + 1, grid.width - 1)) {
      for (const brY of range(tl.y + 1, grid.height - 1)) {
        // idiot they have to be SQUARE
        const width = tlX - brX;
        const height = tlY - brY;
        if (width !== height) {
          continue;
        }

        // check we have a tree in all 4 corners
        const hasTl = grid.valueAt(new Position(tlX, tlY)) === "#";
        const hasTr = grid.valueAt(new Position(tlX, brY)) === "#";
        const hasBl = grid.valueAt(new Position(brX, tlY)) === "#";
        const hasBr = grid.valueAt(new Position(brX, brY)) === "#";
        if (hasTl && hasTr && hasBl && hasBr) {
          debugGrid.setValue(new Position(tlX, tlY), numTrees.toString());
          numTrees++;
        }
      }
    }
  }

  debugGrid.print();

  return numTrees;
}

export function day03b_smart(input: string) {
  const grid = input.toGrid();

  let numTrees = 0;

  // for each top left corner tree
  for (const tl of grid.positions.filter((p) => p.value === "#")) {
    const toRight = grid.width - tl.x - 1;
    const toBottom = grid.height - tl.y - 1;
    const maxSquareSize = Math.min(toRight, toBottom);
    for (const rotation of range(0, maxSquareSize / 2)) {
    }
  }

  return numTrees;
}

export function day03b_borked(input: string) {
  const grid = input.toGrid();

  let trees = new Set<string>();
  let numTrees = 0;

  // for each top left corner tree
  for (const tl of grid.positions.filter((p) => p.value === "#")) {
    for (const tr of grid.positions.filter((p) => p.value === "#")) {
      if (tl.equals(tr)) {
        continue;
      }
      // if (tl.x === tr.x || tl.y === tr.y) {
      //   continue;
      // }

      const direction = new Direction(tr.x - tl.x, tr.y - tl.y);

      // sanity check
      const tl2 = tl.moveOrNull(direction);
      assert(tl2?.equals(tr), `tl2 ${tl2?.toString()} should equal tr ${tr.toString()}`);

      const direction2 = new Direction(direction.dy, direction.dx);
      const br = tl.moveOrNull(direction2);
      if (br === null) {
        continue;
      }

      const direction3 = new Direction(-direction2.dy, direction2.dx);
      const bl = br.moveOrNull(direction3);
      if (bl === null) {
        continue;
      }

      // if (tl.equals(br)) {
      //   continue;
      // }
      // if (tr.equals(bl)) {
      //   continue;
      // }

      if ([tl, tr, bl, br].unique((x) => x.key).length !== 4) {
        // console.log(
        //   1111,
        //   [tl, tr, bl, br].unique((x) => x.key),
        // );
        continue;
      }

      // square check
      const distance1 = tl.manhattanDistanceTo(tr);
      const distance2 = tr.manhattanDistanceTo(br);
      const distance3 = br.manhattanDistanceTo(bl);
      const distance4 = bl.manhattanDistanceTo(tl);
      console.log([distance1, distance2, distance3, distance4]);
      if ([distance1, distance2, distance3, distance4].unique((x) => x.toString()).length > 1) {
        // not square
        // continue;
      }

      //
      // const xStep = tr.x - tl.x;
      // const yStep = tr.y - tl.y;
      //
      // const bl = grid.itemAtOrNull(new Position(tl.x + xStep, tl.y + rise));
      // const br = grid.itemAtOrNull(new Position(tr.x + run, tr.y + rise));
      //
      if (bl && br && bl.value === "#" && br.value === "#") {
        numTrees++;
        trees.add(
          [tl, tr, bl, br]
            .map((x) => x.key)
            .toSorted()
            .join(":"),
        );
      }
    }
  }

  console.log(trees);
  return trees.size;
}

export function day03b(input: string) {
  const grid = input.toGrid();

  let trees = new Set<string>();
  let numTrees = 0;

  // for each top left corner tree
  for (const tl of grid.positions.filter((p) => p.value === "#")) {
    for (const tr_trial of grid.positions.filter((p) => p.value === "#")) {
      if (tl.equals(tr_trial)) {
        continue;
      }

      const dx = tr_trial.x - tl.x;
      const dy = tr_trial.y - tl.y;

      const tr = tl.moveOrNull(new Direction(dx, dy));
      assert(tr !== null && tr.equals(tr_trial));

      const br = tr.moveOrNull(new Direction(-dy, dx));
      if (br === null || br.value !== "#") {
        continue;
      }

      const bl = br.moveOrNull(new Direction(-dx, -dy));
      if (bl === null || bl.value !== "#") {
        continue;
      }

      if ([tl, tr, bl, br].unique((x) => x.key).length !== 4) {
        continue;
      }

      numTrees++;
      trees.add(
        [tl, tr, bl, br]
          .map((x) => x.key)
          .toSorted()
          .join(":"),
      );
    }
  }

  return trees.size;
}
