import assert from "node:assert";
import { Grid, Position } from "../utilities";

export function day06a_v0(input: string) {
  // const connectionPairs: Array<[number, number]> = [];
  let connections = new Map<number, Set<number>>();

  const markConnection = (from: number, to: number) => {
    const arr = connections.get(from) || new Set<number>();
    arr.add(to);
    connections.set(from, arr);
    // connectionPairs.push([from, to]);
  };

  input.lines().map((line) => {
    const [fromStr, toStr] = line.split("-");
    const from = fromStr.toInt();
    const to = toStr.split(",").map((x) => x.toInt());
    to.forEach((to1) => {
      markConnection(from, to1);
      markConnection(to1, from);
    });
  });

  // peel off the edges
  let remainingNodes = new Set(connections.keys().toArray());
  let nextRemainingNodes = structuredClone(remainingNodes);

  while (remainingNodes.size > 1) {
    console.log("Removing < 4s", remainingNodes.size, remainingNodes);
    for (const node of remainingNodes.keys().toArray()) {
      const neighbours = connections.get(node)!;
      const remainingNeighbours = neighbours
        .keys()
        .toArray()
        .count((n) => remainingNodes.has(n));
      console.log(neighbours.size, remainingNeighbours);

      if (remainingNeighbours < 4) {
        nextRemainingNodes.delete(node);
      }
    }

    remainingNodes = nextRemainingNodes;
  }
  //
  // console.log("Removing < 3s", remainingNodes.size);
  // for (const node of remainingNodes.keys().toArray()) {
  //   const numNeighbours = connections.get(node)!.size;
  //   if (numNeighbours < 3) {
  //     remainingNodes.delete(node);
  //   }
  // }
  console.log("remainingNodes", remainingNodes);

  for (const [from, to] of connections.entries()) {
    if (remainingNodes.has(from)) {
      // console.log(from, to.values().toArray().length);
      const neighbours = connections.get(from)!;
      const remainingNeighbours = neighbours
        .keys()
        .toArray()
        .count((n) => remainingNodes.has(n));
      console.log(`from ${from}, remain: ${remainingNeighbours}`);
    }
  }
  return 123;
}

export function day06a(input: string) {
  // const connectionPairs: Array<[number, number]> = [];
  let connections = new Map<number, Set<number>>();

  const markConnection = (from: number, to: number) => {
    const arr = connections.get(from) || new Set<number>();
    arr.add(to);
    connections.set(from, arr);
    // connectionPairs.push([from, to]);
  };

  input.lines().map((line) => {
    const [fromStr, toStr] = line.split("-");
    const from = fromStr.toInt();
    const to = toStr.split(",").map((x) => x.toInt());
    to.forEach((to1) => {
      markConnection(from, to1);
      markConnection(to1, from);
    });
  });

  const connectionsSnapshot = structuredClone(connections);
  while (connections.size > 1) {
    for (const node of connectionsSnapshot.keys()) {
      const neighbours = connections.get(node)!;
      if (neighbours.size < 4) {
        console.log(`${node} has ${neighbours.size} neighbours ${neighbours.keys().toArray()}`);
        // edge node, remove it
        // first remove from all sub sets
        connectionsSnapshot.values().forEach((set) => set.delete(node));
        connectionsSnapshot.delete(node);
      }
    }

    console.log(connectionsSnapshot.size);
    if (connectionsSnapshot.size === 0) {
      break;
    }
    connections = structuredClone(connectionsSnapshot);
  }

  console.log(connections.keys());
}

export function day06b(input: string) {
  let connections = new Map<number, Set<number>>();

  const markConnection = (from: number, to: number) => {
    const arr = connections.get(from) || new Set<number>();
    arr.add(to);
    connections.set(from, arr);
    // connectionPairs.push([from, to]);
  };

  input.lines().map((line) => {
    const [fromStr, toStr] = line.split("-");
    const from = fromStr.toInt();
    const to = toStr.split(",").map((x) => x.toInt());
    to.forEach((to1) => {
      markConnection(from, to1);
      markConnection(to1, from);
    });
  });

  // peel into layers
  const layers: Array<{ node: number; connectionsDuringPeel: number }[]> = [];

  let connections1 = structuredClone(connections);
  const connectionsSnapshot = structuredClone(connections);
  while (connections1.size > 1) {
    const nodesInLayer: any[] = [];
    for (const node of connectionsSnapshot.keys()) {
      const neighbours = connections1.get(node)!;
      if (neighbours.size < 4) {
        // edge node, remove it
        // first remove from all sub sets
        connectionsSnapshot.values().forEach((set) => set.delete(node));
        connectionsSnapshot.delete(node);
        nodesInLayer.push({ node, connectionsDuringPeel: neighbours.size });
      }
    }

    layers.push(nodesInLayer);

    // console.log(connectionsSnapshot.size);
    // if (connectionsSnapshot.size === 0) {
    //   break;
    // }

    // this one is the right answer at least
    // if (connectionsSnapshot.size === 1) {
    //   layers.push([
    //     {
    //       node: connectionsSnapshot.keys().toArray()[0],
    //       connectionsDuringPeel: 4, // IDK
    //     },
    //   ]);
    // }
    connections1 = structuredClone(connectionsSnapshot);
  }

  // console.log(layers);

  // now we need to orient each layer
  // for (const layer of layers) {
  //   const corners = layer.filter((n) => n.connectionsDuringPeel === 2);
  //   console.log(corners);
  // }

  // car thoughts
  // 1 - do top layer of grid manually
  // construt grid
  const layer0 = layers[0];
  const layer0Corners = layer0.filter((n) => n.connectionsDuringPeel === 2);
  console.log({ layer0Corners });

  // layer 0 corner
  // ??: 98 -----> 1145
  // ??: 1145
  // ??: 495
  // ??: 1414
  // const corners = layer0Corners.map((x) => x.node);

  const grid = Grid.fromSize<null | number>(41, 41, null);

  // let prev = 1537;
  // let from = 98;
  // let next = 0;
  // let length = 1;

  const walkEdge = (prev: number, from: number, to: number) => {
    let next = 0;
    let length = 1;

    const items = [];
    items.push(from);

    while (true) {
      let fromConnectionsInLayer0 = connections
        .get(from)!
        .keys()
        .filter((n) => layer0.some((l) => l.node === n))
        .toArray();
      assert(fromConnectionsInLayer0.length === 2);
      next = fromConnectionsInLayer0[0] === prev ? fromConnectionsInLayer0[1] : fromConnectionsInLayer0[0];
      // console.log(`${from} -> ${next}`);
      items.push(next);
      length++;
      if (next === to) {
        break;
      }
      // if (corners.includes(next)) {
      //   // we've hit a corner!
      //   console.log("hit corner", { prev, from, next, length });
      //   break;
      // }

      prev = from;
      from = next;
    }

    return items;
  };

  // pick one direction

  // populate TL -> TR of the grid
  walkEdge(1227, 98, 1145).forEach((item, x) => {
    grid.setValue(new Position(x, 0), item);
  });

  // TL -> BL
  walkEdge(1537, 98, 495).forEach((item, y) => {
    grid.setValue(new Position(0, y), item);
  });

  // TR -> BR
  walkEdge(971, 1145, 1414).forEach((item, y) => {
    grid.setValue(new Position(grid.width - 1, y), item);
  });

  // BL -> BR
  walkEdge(1242, 495, 1414).forEach((item, x) => {
    grid.setValue(new Position(x, grid.height - 1), item);
  });

  // grid.print();

  // 2 - iterate inside the layers, find matching n-1 layer items, position in the new layer
  for (const layerIdx of range(1, layers.length - 1)) {
    // const layerIdx = idx + 1;
    const layer = layers[layerIdx];
    // console.log("layer", layerIdx);
    for (const light of layer) {
      const connectionToPrevLayer = connections
        .get(light.node)!
        .keys()
        .filter((n) => layers[layerIdx - 1].some((l) => l.node === n))
        .toArray();

      const prevLayerItem = connectionToPrevLayer[0];
      assert(prevLayerItem !== undefined);

      const prevLayerGridItem = grid.positions.find((x) => x.value === prevLayerItem);
      assert(prevLayerGridItem !== undefined);
      assert(prevLayerGridItem?.value !== null);

      const potentialPositions = Direction.CARDINAL.map((dir) => prevLayerGridItem.moveOrNull(dir)).filter(
        (x) => x !== null,
      );
      // filter down to those within our current layer
      const filteredPositions = potentialPositions.filter((pos) => {
        const check1 =
          pos.x === layerIdx ||
          pos.y === layerIdx ||
          pos.x === grid.width - 1 - layerIdx ||
          pos.y === grid.height - 1 - layerIdx;
        // and ansure there is no grid pos here already
        const check2 = grid.valueAt(new Position(pos.x, pos.y)) === null;

        return check1 && check2;
      });
      // console.log(filteredPositions);
      // console.log({ prevLayerGridItem, potentialPositions, filteredPositions });
      assert(filteredPositions.length === 1);
      const thisPosition = filteredPositions[0]!;
      grid.setValue(thisPosition, light.node);
    }
  }

  console.log("light1", grid.positions.findOne((x) => x.value === 1).toString());
  console.log("light2", grid.positions.findOne((x) => x.value === 2).toString());
  console.log("light3", grid.positions.findOne((x) => x.value === 3).toString());

  console.log("light1 c", convertCoords(grid.positions.findOne((x) => x.value === 1)).toString());
  console.log("light2 c", convertCoords(grid.positions.findOne((x) => x.value === 2)).toString());
  console.log("light3 c", convertCoords(grid.positions.findOne((x) => x.value === 3)).toString());

  console.log("light 2026", convertCoords(grid.positions.findOne((x) => x.value === 2026)).toString());

  function convertCoords(pos: Position): Position {
    // as-per my scrap paper
    // return new Position(grid.height - pos.y, pos.x);

    // rotate points -90º within our grid system
    // return new Position(pos.y, grid.width - 1 - pos.x);
    return new Position(60 - pos.x, 26 + pos.y);
  }

  return 123;
}
