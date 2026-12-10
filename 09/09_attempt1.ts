import { Grid, GridPosition } from "../utilities";
import assert from "node:assert";

const shapes: Record<string, Direction[]> = {
  "|": [Direction.UP, Direction.DOWN],
  "-": [Direction.LEFT, Direction.RIGHT],
  J: [Direction.UP, Direction.LEFT],
  F: [Direction.DOWN, Direction.RIGHT],
  L: [Direction.UP, Direction.RIGHT],
  7: [Direction.DOWN, Direction.LEFT],
};

const printCosts: any = {
  "|": 2,
  "-": 3,
  J: 13,
  F: 5,
  L: 11,
  7: 7,
};

export function day09a(input: string) {
  const grid = input.toGrid();

  let repairedDamage = true;
  while (repairedDamage) {
    repairedDamage = false;
    for (const pos of grid.positions) {
      if (pos.value !== ".") {
        continue;
      }

      // see if we can deduce what pos must be
      const availableDirections: Direction[] = [];
      const requiredDirections: Direction[] = [];

      if (pos.upOrNull()?.value === ".") {
        availableDirections.push(Direction.UP);
      }
      if (["|", "F", "7"].indexOf(pos.upOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.UP);
        requiredDirections.push(Direction.UP);
      }

      if (pos.rightOrNull()?.value === ".") {
        availableDirections.push(Direction.RIGHT);
      }
      if (["-", "7", "J"].indexOf(pos.rightOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.RIGHT);
        requiredDirections.push(Direction.RIGHT);
      }

      if (pos.downOrNull()?.value === ".") {
        availableDirections.push(Direction.DOWN);
      }
      if (["|", "L", "J"].indexOf(pos.downOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.DOWN);
        requiredDirections.push(Direction.DOWN);
      }

      if (pos.leftOrNull()?.value === ".") {
        availableDirections.push(Direction.LEFT);
      }
      if (["-", "L", "F"].indexOf(pos.leftOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.LEFT);
        requiredDirections.push(Direction.LEFT);
      }

      // if (pos.x === 0 && pos.y === 8) {
      //   console.log({ ad: availableDirections.toString(), rd: requiredDirections.toString() });
      //   pos.value = "X";
      //   grid.print();
      //   pos.value = ".";
      //   console.log("");
      //   console.log("");
      // }

      if (requiredDirections.length > 0) {
        const possibleRequiredShapes = Object.entries(shapes)
          .filter(([shape, dirs]) => {
            const everyRequiredDirectionMatches = requiredDirections.every((d) => dirs.includes(d));

            const everyDirectionAvailable = dirs.every((d) => availableDirections.includes(d));

            return everyRequiredDirectionMatches && everyDirectionAvailable;
          })
          .map(([shape, dir]) => shape);
        //
        // if (possibleRequiredShapes.length > 1) {
        //   console.log(pos.toString(), possibleRequiredShapes);
        //   pos.value = "X";
        //   grid.print();
        //   pos.value = ".";
        // }

        if (possibleRequiredShapes.length === 1) {
          pos.value = possibleRequiredShapes[0];
          repairedDamage = true;
          continue;
        }
      } else {
        // no directions are strictly required, is there only one direction that matches exactly?
        if (availableDirections.length === 2) {
          const matchingAvailableShape = Object.entries(shapes)
            .filter(([shape, dirs]) => {
              return dirs.every((d) => availableDirections.includes(d));
            })
            .map(([shape, dir]) => shape);

          if (matchingAvailableShape.length === 1) {
            pos.value = matchingAvailableShape[0];
            repairedDamage = true;
            continue;
          }
        }
      }
    }
  }

  /// ------- now compute the print time
  let sum = 0;
  for (const pos of grid.positions) {
    const positionFactor = 1 + pos.y + 1000 * pos.x;
    const printCost = printCosts[pos.value] || 0;
    sum += printCost * positionFactor;
  }

  // grid.print();
  return sum;
}

const shapes2: Record<string, Array<Direction>> = {
  "|": [Direction.UP, Direction.DOWN],
  "-": [Direction.LEFT, Direction.RIGHT],
  J: [Direction.UP, Direction.LEFT],
  F: [Direction.DOWN, Direction.RIGHT],
  L: [Direction.UP, Direction.RIGHT],
  7: [Direction.DOWN, Direction.LEFT],
  ".": Direction.CARDINAL,
  "#": [],
};

export function day09b(input: string) {
  const grid = input.toGrid();

  // TODO: WAIT gotta use part A first

  console.log(
    "initial load",
    grid.positions.count((p) => p.value === "."),
  );
  fillInImplieds(grid);
  console.log(
    "after fillInImplieds",
    grid.positions.count((p) => p.value === "."),
  );
  fillInGrid(grid);
  console.log(
    "after fillInGrid",
    grid.positions.count((p) => p.value === "."),
  );

  grid.print();

  /// ------- now compute the print time
  let sum = 0;
  for (const pos of grid.positions) {
    const positionFactor = 1 + pos.y + 1000 * pos.x;
    const printCost = printCosts[pos.value] || 0;
    sum += printCost * positionFactor;
  }

  return sum;
}

function fillInImplieds(grid: Grid<string>) {
  let repairedDamage = true;
  while (repairedDamage) {
    repairedDamage = false;
    for (const pos of grid.positions) {
      if (pos.value !== ".") {
        continue;
      }

      // see if we can deduce what pos must be
      const availableDirections: Direction[] = [];
      const requiredDirections: Direction[] = [];

      if (pos.upOrNull()?.value === ".") {
        availableDirections.push(Direction.UP);
      }
      if (["|", "F", "7"].indexOf(pos.upOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.UP);
        requiredDirections.push(Direction.UP);
      }

      if (pos.rightOrNull()?.value === ".") {
        availableDirections.push(Direction.RIGHT);
      }
      if (["-", "7", "J"].indexOf(pos.rightOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.RIGHT);
        requiredDirections.push(Direction.RIGHT);
      }

      if (pos.downOrNull()?.value === ".") {
        availableDirections.push(Direction.DOWN);
      }
      if (["|", "L", "J"].indexOf(pos.downOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.DOWN);
        requiredDirections.push(Direction.DOWN);
      }

      if (pos.leftOrNull()?.value === ".") {
        availableDirections.push(Direction.LEFT);
      }
      if (["-", "L", "F"].indexOf(pos.leftOrNull()?.value!) !== -1) {
        availableDirections.push(Direction.LEFT);
        requiredDirections.push(Direction.LEFT);
      }

      // if (pos.x === 0 && pos.y === 8) {
      //   console.log({ ad: availableDirections.toString(), rd: requiredDirections.toString() });
      //   pos.value = "X";
      //   grid.print();
      //   pos.value = ".";
      //   console.log("");
      //   console.log("");
      // }

      if (requiredDirections.length > 0) {
        const possibleRequiredShapes = Object.entries(shapes)
          .filter(([shape, dirs]) => {
            const everyRequiredDirectionMatches = requiredDirections.every((d) => dirs.includes(d));

            const everyDirectionAvailable = dirs.every((d) => availableDirections.includes(d));

            return everyRequiredDirectionMatches && everyDirectionAvailable;
          })
          .map(([shape, dir]) => shape);
        //
        // if (possibleRequiredShapes.length > 1) {
        //   console.log(pos.toString(), possibleRequiredShapes);
        //   pos.value = "X";
        //   grid.print();
        //   pos.value = ".";
        // }

        if (possibleRequiredShapes.length === 1) {
          pos.value = possibleRequiredShapes[0];
          repairedDamage = true;
          continue;
        }
      } else {
        // no directions are strictly required, is there only one direction that matches exactly?
        if (availableDirections.length === 2) {
          const matchingAvailableShape = Object.entries(shapes)
            .filter(([shape, dirs]) => {
              return dirs.every((d) => availableDirections.includes(d));
            })
            .map(([shape, dir]) => shape);

          if (matchingAvailableShape.length === 1) {
            pos.value = matchingAvailableShape[0];
            repairedDamage = true;
            continue;
          }
        }
      }
    }
  }
}

export function fillInGrid(grid: Grid<string>) {
  // pick a point, follow the path around until we cannot proceed. Upon failure, backtrack
  // stop when we reach our original point
  // const grid = input.toGrid();
  const start = grid.positions.find((p) => p.value === "-")!;
  let bestLength = 0;

  const isViable = (pos: GridPosition<string>): boolean => {
    let open = 0;
    let forced = 0;
    for (const dir of Direction.CARDINAL) {
      const nb = pos.moveOrNull(dir);
      if (!nb || nb.value === "#") {
        continue;
      }
      if (nb.value === ".") {
        open++;
      } else if (shapes[nb.value].includes(dir.rotate180())) {
        open++;
        forced++;
      }
    }
    return open >= 2 && forced <= 2;
  };

  const canPlace = (char: string, atPos: GridPosition<string>) => {
    const directionsToSend = shapes[char];

    for (const dir of Direction.CARDINAL) {
      const mustGoN = directionsToSend.includes(dir);
      const dirPos = atPos.moveOrNull(dir);
      if (mustGoN && dirPos === null) {
        return false; // can't go [dir]
      }
      if (mustGoN && dirPos?.value === "#") {
        return false; // can't point into a wall
      }
      if (!mustGoN && dirPos?.value === "#") {
        // this direction does not matter
        continue;
      }
      if (dirPos && dirPos.value !== "." && shapes[dirPos.value].includes(dir.rotate180()) !== mustGoN) {
        // doesn't match directiom
        return false;
      }
    }

    return true;
  };

  const pushForward = (fromPos: GridPosition<string>, entryDirection: Direction, distanceTraveled: number): boolean => {
    if (fromPos.value === "#") {
      return false;
    }

    // zoom to the next unknown
    let i = 0;
    while (fromPos.value !== ".") {
      if (fromPos.equals(start)) {
        // console.log("at start", distanceTraveled);

        if (!grid.contains(".")) {
          // console.log("OMG no dots!!!");
          // grid.print();
          return true;
        } else if (distanceTraveled > 0) {
          if (distanceTraveled > bestLength) {
            const numDots = grid.positions.count((p) => p.value === ".");
            console.log("at start but did not travel every node, best length though", distanceTraveled, numDots);
            bestLength = distanceTraveled;
            grid.print();
            console.log("at start but did not travel every node, best length though", distanceTraveled, numDots);
            console.log("");
            console.log("");
            console.log("");
          }
          return false;
        }
      }

      // console.log({ i, fromPos, fromPosVal: fromPos.value, entryDirection });
      // grid.print();

      const nextDirection = shapes[fromPos.value].findOne((d) => d !== entryDirection.rotate180());
      entryDirection = nextDirection;
      fromPos = fromPos.move(nextDirection);
      distanceTraveled++;
      // console.log(fromPos.toString(), fromPos.value, nextDirection);
      i++;
      if (i >= 1000) {
        console.log("stuck in a loop");
        grid.print();
      }
    }

    // we can move in any direction except backwards
    const validNextDirections = Direction.CARDINAL.filter((dir) => dir !== entryDirection.rotate180());
    for (const nextDirection of validNextDirections) {
      const shapesToGetThere = Object.entries(shapes).filter(([shape, dirs]) => {
        return dirs.includes(nextDirection) && dirs.includes(entryDirection.rotate180());
      });
      assert(shapesToGetThere.length === 1);
      const shapeToGetThere = shapesToGetThere[0][0];
      if (fromPos.value !== ".") {
        assert(fromPos.value === shapeToGetThere, `on a not '.' (${fromPos.value}) but heading ${shapeToGetThere}??`);
      }

      const nextPos = fromPos.moveOrNull(nextDirection);
      if (nextPos === null) {
        continue;
      }
      // console.log({
      //   nextPosV: nextPos.value,
      //   nextDirection: nextDirection.toString(),
      //   shapez: shapes2[nextPos.value].toString(),
      // });
      // TODO: are these checks redundanct?
      const nextPosIsValid = shapes2[nextPos.value].includes(nextDirection.rotate180());
      const canPlaceNextShape = canPlace(shapeToGetThere, fromPos);

      if (nextPosIsValid && canPlaceNextShape) {
        // fromPos.value = "X";
        // grid.print();
        // console.log("");
        // console.log("");
        fromPos.value = shapeToGetThere;

        // avoid blocking adjacent '.'s
        const strandsANeighbour = Direction.CARDINAL.some((dir) => {
          const nb = fromPos.moveOrNull(dir);
          return nb?.value === "." && !isViable(nb);
        });
        if (strandsANeighbour) {
          fromPos.value = ".";
          continue;
        }

        const subRes = pushForward(nextPos, nextDirection, distanceTraveled + 1);
        if (subRes) {
          return true;
        }
        // console.log("BACKTGRACK");
        fromPos.value = ".";
      } else {
        // console.log("not valid...");
      }
    }

    // tried all directions I guess
    return false;
  };

  const solved = pushForward(start, Direction.RIGHT, 0);
  console.log("solved??", solved);
  assert(solved, "could not solve the grid");
}
