import { GridPosition } from "../utilities";
import assert from "node:assert";

export function day10(input: string) {
  const grids = input.split("\n\n").map((seg) => seg.toGrid());

  const shortestPathToShelter = (froms: GridPosition<string>[]) => {
    // pre-compute distances to shelter from every location
    const distancesToShelters = new Map<string, number>();
    const queue = froms[0].grid.positions.filter((pos) => pos.value === "S");
    queue.forEach((pos) => distancesToShelters.set(pos.key, 0));
    while (queue.length > 0) {
      const pos = queue.shift()!;
      for (const dir of Direction.CARDINAL) {
        const next = pos.moveOrNull(dir);
        if (next === null || next.value === "#" || distancesToShelters.has(next.key)) {
          continue; // can't move here (or have been here with a shorter path)
        }
        distancesToShelters.set(next.key, distancesToShelters.get(pos.key)! + 1);
        queue.push(next);
      }
    }

    let seenPositions = new Map<string, number>(); // lowest step for each seenPosition

    type Entry = { poss: GridPosition<string>[]; distance: number };

    // a* score (distance we've traveled + how far we are from a shelter)
    const score = (entry: Entry) => {
      const distanceToShelter = Math.max(
        ...entry.poss.map((pos) => {
          const d = distancesToShelters.get(pos.key);
          assert(d !== undefined);
          return d;
        }),
      );
      return distanceToShelter + entry.distance;
    };

    // .toSorted was killing us, swap to bucket sorting
    // TODO: binary heap util would solve this
    const buckets: Entry[][] = [];
    const heads: number[] = [];
    let lowest = Infinity;
    let size = 0;

    const push = (entry: Entry) => {
      const s = score(entry);
      if (buckets[s] === undefined) {
        buckets[s] = [];
        heads[s] = 0;
      }
      buckets[s].push(entry);
      if (s < lowest) {
        lowest = s;
      }
      size++;
    };

    const pop = (): Entry => {
      while (heads[lowest] === undefined || heads[lowest] >= buckets[lowest].length) {
        if (buckets[lowest] !== undefined) {
          buckets[lowest] = [];
          heads[lowest] = 0;
        }
        lowest++;
      }
      size--;
      return buckets[lowest][heads[lowest]++];
    };
    push({ poss: froms, distance: 0 });

    while (true) {
      const { poss, distance } = pop();

      if (poss.every((pos) => pos.value === "S")) {
        return distance;
      }

      const nextPosss = Direction.CARDINAL.mapNotNull((dir) => {
        const nextPoss = poss.map((currentPos) => {
          const newPosForSingleRobot = currentPos.moveOrNull(dir);
          const canMove = newPosForSingleRobot !== null && newPosForSingleRobot.value !== "#";
          return canMove ? newPosForSingleRobot : currentPos;
        });

        const seenKey = nextPoss.map((nextPos) => nextPos.key).join(";");
        // already been here
        const lowestDistanceToHere = seenPositions.get(seenKey);
        const newDistance = distance + 1;
        if (lowestDistanceToHere === undefined || distance + 1 < lowestDistanceToHere) {
          // we've never been here before, or we have but with a longer path
          seenPositions.set(seenKey, newDistance);
          return { poss: nextPoss, distance: newDistance };
        }

        return null; // already been here with fewer steps, skip
      });

      nextPosss.forEach(push);
    }
  };

  const partA = grids
    .map((grid) => {
      const robots = grid.positions.filter((pos) => pos.value === "@");
      return robots.map((robotPos) => shortestPathToShelter([robotPos])).sum();
    })
    .product();

  const partB = grids
    .map((grid) => {
      const robots = grid.positions.filter((pos) => pos.value === "@");
      return shortestPathToShelter(robots);
    })
    .product();

  return { partA, partB };
}
