import { Grid, Position } from "../utilities";

export function day06(input: string, publishedCoords: Record<number, Position>, targetLight: string) {
  // parse input & store a list of every light + each lights connections
  const lightConnections: Record<string, string[]> = {};
  input.lines().forEach((line) => {
    const [from, toStr] = line.split("-");
    toStr.split(",").forEach((to) => {
      lightConnections[from] = (lightConnections[from] || []).concat([to]);
      lightConnections[to] = (lightConnections[to] || []).concat([from]);
    });
  });

  // calculate the grid size based on the number of lights, and set up a grid that we can start populating
  const gridSize = Math.sqrt(Object.keys(lightConnections).length);
  const grid = Grid.fromSize(gridSize, gridSize, "");

  // populate the top most row of our grid, by picking a corner and working across from left to right
  // we start at the first corner we find, by looking for lights with only 2 connections (like a corner puzzle piece)
  const firstCorner = Object.entries(lightConnections).find(([, neighbours]) => neighbours.length === 2)![0];
  let currentLight = firstCorner;
  for (const x of range(grid.width)) {
    grid.setValue(new Position(x, 0), currentLight);

    // take another step, find the next item for our top row
    currentLight = lightConnections[currentLight].find((neighbourLight) => {
      const isAlreadyInGrid = grid.contains(neighbourLight);
      const isEdgePiece = lightConnections[neighbourLight].length <= 3;
      return !isAlreadyInGrid && isEdgePiece;
    })!;
  }

  // populate the grid downwards, row-by-row (skipping the first row, which we populated above)
  // at each cell, there will only be one valid neighbour of the item above it
  for (const y of range(1, grid.height - 1)) {
    for (const x of range(grid.width)) {
      const lightAboveUs = grid.valueAt(new Position(x, y - 1))!;
      // find the only connection from the light above us that is not in the grid yet, that must be us
      const lightHere = lightConnections[lightAboveUs].findOne((neighbourLight) => !grid.contains(neighbourLight));

      grid.setValue(new Position(x, y), lightHere);
    }
  }

  // construct a transformer between the coords we're given, and the local coords we've measured
  const localCoords: Record<number, Position> = {
    1: grid.positions.findOne((x) => x.value === "1"),
    2: grid.positions.findOne((x) => x.value === "2"),
    3: grid.positions.findOne((x) => x.value === "3"),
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
