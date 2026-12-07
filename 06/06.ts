import { Grid, Position } from "../utilities";

export function day06(input: string, publishedCoords: Record<number, Position>, targetLight: number) {
  // parse input & store a list of every light + each lights connections
  const lightConnections = new Map<number, number[]>();
  input.lines().forEach((line) => {
    const [fromStr, toStr] = line.split("-");
    const from = fromStr.toInt();
    toStr
      .split(",")
      .map((x) => x.toInt())
      .forEach((to) => {
        lightConnections.set(from, (lightConnections.get(from) || []).concat([to]));
        lightConnections.set(to, (lightConnections.get(to) || []).concat([from]));
      });
  });

  // calculate the grid size based on the number of lights, and set up a grid that we can start populating
  const gridSize = Math.sqrt(lightConnections.size);
  const grid = Grid.fromSize<null | number>(gridSize, gridSize, null);

  // populate the top most row of our grid, by picking a corner and working across from left to right
  // we start at the first corner we find, by looking for lights with only 2 connections (like a corner puzzle piece)
  let currentLight = lightConnections
    .entries()
    .filter(([, neighbours]) => neighbours.length === 2)
    .find(([node]) => node)![0];
  for (const x of range(grid.width)) {
    grid.setValue(new Position(x, 0), currentLight);

    // take another step, find the next item for our top row
    currentLight = lightConnections.get(currentLight)!.find((n) => {
      const isAlreadyInGrid = grid.contains(n);
      const isEdgePiece = lightConnections.get(n)!.length <= 3;
      return !isAlreadyInGrid && isEdgePiece;
    })!;
  }

  // populate the grid downwards, row-by-row (skipping the first row, which we populated above)
  // at each cell, there will only be one valid neighbour of the item above it
  for (const y of range(1, grid.height - 1)) {
    for (const x of range(grid.width)) {
      const lightAboveUs = grid.valueAt(new Position(x, y - 1))!;
      // find the only connection from the light above us that is not in the grid yet, that must be us
      const lightHere = lightConnections.get(lightAboveUs)!.findOne((n) => !grid.contains(n));

      grid.setValue(new Position(x, y), lightHere);
    }
  }

  // construct a transformer between the coords we're given, and the local coords we've measured
  const localCoords: Record<number, Position> = {
    1: grid.positions.findOne((x) => x.value === 1),
    2: grid.positions.findOne((x) => x.value === 2),
    3: grid.positions.findOne((x) => x.value === 3),
  };

  // brute force because I ain't no :fred-greer:
  const linearTransformOperations: Array<(pos: Position) => number> = [
    (pos) => pos.x,
    (pos) => -pos.x,
    (pos) => pos.y,
    (pos) => -pos.y,
  ];
  let transform = (pos: Position) => pos;
  outer: for (const xTransform of linearTransformOperations) {
    for (const yTransform of linearTransformOperations) {
      const xOffset = publishedCoords[1].x - xTransform(localCoords[1]);
      const yOffset = publishedCoords[1].y - yTransform(localCoords[1]);
      transform = (pos: Position) => {
        return new Position(xTransform(pos) + xOffset, yTransform(pos) + yOffset);
      };

      // test whether our new transformer correctly maps all local coords to the published versions
      const transformerMatches = Object.entries(publishedCoords).every(([key, publishedPos]) => {
        const localTransformed = transform(localCoords[key.toInt()]);
        return localTransformed.equals(publishedPos);
      });

      // if it does, stop searching
      if (transformerMatches) {
        break outer;
      }
    }
  }

  // compute final results
  const gridCentrePosition = new Position(Math.floor(grid.width / 2), Math.floor(grid.height / 2));
  const partA = grid.valueAt(gridCentrePosition);

  const localTargetLight = grid.positions.findOne((x) => x.value === targetLight);
  const convertedTargetLight = transform(localTargetLight);
  const partB = `${convertedTargetLight.x},${convertedTargetLight.y}`;

  return { partA, partB };
}
