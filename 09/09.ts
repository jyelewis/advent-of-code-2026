import { Grid, GridPosition, Position } from "../utilities";
import assert from "node:assert";

// emotionally draining puzzle, ceebs to clean up rn

const shapes: Record<string, Direction[]> = {
  "|": [Direction.UP, Direction.DOWN],
  "-": [Direction.LEFT, Direction.RIGHT],
  J: [Direction.UP, Direction.LEFT],
  F: [Direction.DOWN, Direction.RIGHT],
  L: [Direction.UP, Direction.RIGHT],
  7: [Direction.DOWN, Direction.LEFT],
};

const printCosts: Record<string, number> = {
  "|": 2,
  "-": 3,
  J: 13,
  F: 5,
  L: 11,
  7: 7,
};

// judge only by its immediate neighbours (og computeLegalPlacements)
function candidateShapes(pos: GridPosition<string>): string[] {
  assert(pos.value === ".");

  const requiredDirections: Direction[] = [];
  const potentialDirections: Direction[] = [];
  Direction.CARDINAL.forEach((dir) => {
    const cell = pos.moveOrNull(dir);
    if (cell === null || cell.value === "#") {
      return;
    }
    if (cell.value === ".") {
      potentialDirections.push(dir);
      return;
    }
    assert(cell.value in shapes, `weird cell value ${cell.value}`);
    if (shapes[cell.value].includes(dir.rotate180())) {
      requiredDirections.push(dir);
      potentialDirections.push(dir);
    }
  });

  return Object.entries(shapes)
    .filter(([, shapeDirs]) => {
      const matchesRequired = requiredDirections.every((dir) => shapeDirs.includes(dir));
      const matchesAvailable = shapeDirs.every((dir) => potentialDirections.includes(dir));
      return matchesRequired && matchesAvailable;
    })
    .map(([shape]) => shape);
}

// rejects any shape that would leave a neighbouring '.' with no valid shape
function computeLegalPlacements(pos: GridPosition<string>): string[] {
  assert(pos.value === ".");

  const neighbourDots = Direction.CARDINAL.map((dir) => pos.moveOrNull(dir)).filter(
    (cell): cell is GridPosition<string> => cell?.value === ".",
  );

  return candidateShapes(pos).filter((shape) => {
    pos.value = shape; // try it
    try {
      const strandsANeighbour = neighbourDots.some((dot) => candidateShapes(dot).length === 0);
      return !strandsANeighbour;
    } finally {
      // console.log("AAAAA using exception control flow");
      pos.value = "."; // always put it back, even if an assert throws
    }
  });
}

function repairUnambigiousDamage(grid: Grid<string>) {
  let repairedDamage = true;
  while (repairedDamage) {
    repairedDamage = false;
    for (const pos of grid.positions) {
      if (pos.value !== ".") {
        continue;
      }

      const legalPlacements = computeLegalPlacements(pos);
      if (legalPlacements.length === 0) {
        // ummm, bad state, we can't repair this damage
        return false;
      }
      if (legalPlacements.length === 1) {
        pos.value = legalPlacements[0]!;
        repairedDamage = true;
      }
    }
  }

  return true;
}

function calculatePrintCost(grid: Grid<string>) {
  /// ------- now compute the print time
  let sum = 0;
  for (const pos of grid.positions) {
    const positionFactor = 1 + pos.y + 1000 * pos.x;
    const printCost = printCosts[pos.value] || 0;
    sum += printCost * positionFactor;
  }

  return sum;
}

export function day09a(input: string) {
  const grid = input.toGrid();

  repairUnambigiousDamage(grid);
  return calculatePrintCost(grid);
}

function loopSize(start: GridPosition<string>): false | number {
  // const start = grid.positions.find((p) => p.value === "-");
  assert(start.value !== "#" && start.value !== ".");
  let dir = shapes[start.value][0].rotate180();
  // assert(start);

  let pos = start;

  let loopLength = 0;

  while (true) {
    dir = shapes[pos.value].findOne((d) => d !== dir.rotate180());
    pos = pos.move(dir);

    if (pos.value === "." || pos.value === "#") {
      return false;
    }

    loopLength++;

    if (pos.equals(start)) {
      // we're back to where we started
      return loopLength;
    }
  }
}

function hasInvalidLoops(grid: Grid<string>, expectedLoopSize: number): boolean {
  for (const pos of grid.positions) {
    if (pos.value === "." || pos.value === "#") {
      continue;
    }
    const asdf = loopSize(pos);
    if (asdf !== false && asdf !== expectedLoopSize) {
      return true;
    }
  }

  return false;
}

function hasInvalidLoops_v2(grid: Grid<string>, expectedLoopSize: number): boolean {
  const seen = new Set<number>();
  const key = (p: GridPosition<string>) => p.y * 1000 + p.x;

  for (const start of grid.positions) {
    if (!(start.value in shapes) || seen.has(key(start))) continue;

    let pos = start;
    let dir = shapes[start.value][1];
    let length = 0;
    while (true) {
      seen.add(key(pos));
      length++;
      const next = pos.moveOrNull(dir);
      if (!next || !shapes[next.value]?.includes(dir.rotate180())) break; // open end, not a loop
      if (next.equals(start)) {
        if (length !== expectedLoopSize) return true;
        break;
      }
      if (seen.has(key(next))) break; // already walked from another tile
      dir = shapes[next.value].findOne((d) => d !== dir.rotate180());
      pos = next;
    }
  }
  return false;
}

export function day09b_v1(input: string) {
  const grid = input.toGrid();

  const start = grid.positions.find((p) => p.value === "-")!;
  const expectedLoopSize = grid.positions.count((p) => p.value !== "#");

  const pushForward = (grid: Grid<string>, basicPos: Position, incomingDir: Direction): null | Grid<string> => {
    let pos = grid.itemAt(basicPos);
    assert(pos.value in shapes, `pushForward called with a non shape pos ${pos.value}`);

    // console.log("------------------------------------------------------");
    console.log(
      "remaining dots",
      pos.grid.positions.count((x) => x.value === "."),
    );

    // grid.print();
    if (!repairUnambigiousDamage(pos.grid)) {
      return null;
    }
    // console.log("");

    // grid.print();
    // console.log("------------------------------------------------------");

    // TODO: we're still not avoiding closing off dots - I think that might be the intended solution here

    if (hasInvalidLoops_v2(grid, expectedLoopSize)) {
      // console.log("has invalid loops");
      return null;
    }

    if (!pos.grid.contains(".")) {
      // console.log("Solved!");
      return grid;
    }

    // search ahead to the next '.' so we can try fill it in
    while (pos.value !== ".") {
      incomingDir = shapes[pos.value].findOne((d) => d !== incomingDir.rotate180());
      pos = pos.move(incomingDir);

      // TODO: hm, this isn't enough, we're still getting put into loops.... (try sample input)
      if (pos.equals(basicPos)) {
        // we're back to where we started but we still have dots
        console.log("hit loop");
        return null;
      }
    }

    // now find viable paths forward
    const legalPlacements = computeLegalPlacements(pos);
    for (const legalPlacement of legalPlacements) {
      const newGrid = grid.clone();
      newGrid.setValue(pos.toPosition(), legalPlacement);
      // console.log(`Placing ${legalPlacement} at ${pos.toString()}`);
      const solvedGrid = pushForward(newGrid, pos.toPosition(), incomingDir);
      if (solvedGrid !== null) {
        return solvedGrid;
      }
    }

    return null;
  };

  const solvedGrid = pushForward(grid, start.toPosition(), Direction.RIGHT);
  assert(solvedGrid !== null);

  solvedGrid.print();

  return calculatePrintCost(solvedGrid);
}

export function day09b(input: string) {
  const grid = input.toGrid();

  // const start = grid.positions.find((p) => p.value === "-")!;
  const expectedLoopSize = grid.positions.count((p) => p.value !== "#");

  // flip around to find only binary options instead of following the snake - hoping this reduces our search space and speeds things up
  const search = (grid: Grid<string>): null | Grid<string> => {
    // console.log(
    //   "remaining dots",
    //   grid.positions.count((x) => x.value === "."),
    // );

    // grid.print();
    if (!repairUnambigiousDamage(grid)) {
      return null;
    }
    // console.log("");

    // grid.print();
    // console.log("------------------------------------------------------");

    // TODO: we're still not avoiding closing off dots - I think that might be the intended solution here

    if (hasInvalidLoops_v2(grid, expectedLoopSize)) {
      // console.log("has invalid loops");
      return null;
    }

    if (!grid.contains(".")) {
      // console.log("Solved!");
      return grid;
    }

    const pos = grid.positions.find((p) => p.value === "." && computeLegalPlacements(p).length === 2);
    assert(pos);

    // now find viable paths forward
    const legalPlacements = computeLegalPlacements(pos);
    for (const legalPlacement of legalPlacements) {
      const newGrid = grid.clone();
      newGrid.setValue(pos.toPosition(), legalPlacement);
      // console.log(`Placing ${legalPlacement} at ${pos.toString()}`);
      const solvedGrid = search(newGrid);
      if (solvedGrid !== null) {
        return solvedGrid;
      }
    }

    return null;
  };

  const solvedGrid = search(grid);
  assert(solvedGrid !== null);

  // solvedGrid.print();

  return calculatePrintCost(solvedGrid);
}
