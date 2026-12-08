import { solve } from "yalps";

export function day07(input: string) {
  const constraints: any = {};
  const variables: any = {};

  input.lines().forEach((line, idx) => {
    const [locationName, directionsStr] = line.sscanf`${String} is ${String}`();

    const addExpression = (args: { terms: Array<[number, string]>; xEquals: number; yEquals: number }) => {
      const rand = Math.random().toString(36);
      constraints[`constant_${rand}_Y`] = { equal: args.yEquals };
      constraints[`constant_${rand}_X`] = { equal: args.xEquals };

      args.terms.forEach(([coef, location]) => {
        variables[`${location}_X`] = variables[`${location}_X`] || {};
        variables[`${location}_X`][`constant_${rand}_X`] = coef;

        variables[`${location}_Y`] = variables[`${location}_Y`] || {};
        variables[`${location}_Y`][`constant_${rand}_Y`] = coef;
      });
    };

    if (directionsStr.startsWith("at ")) {
      // A is at 10606,13707
      const [x, y] = directionsStr.sscanf`at ${Number},${Number}`();

      addExpression({
        terms: [[1, locationName]],
        xEquals: x,
        yEquals: y,
      });
      return;
    }

    if (directionsStr.includes(" from ")) {
      // B is +17,-161 from A
      const [dx, dy, subLocName] = directionsStr.sscanf`${Number},${Number} from ${String}`();

      addExpression({
        terms: [
          [1, locationName],
          [-1, subLocName],
        ],
        xEquals: dx,
        yEquals: dy,
      });

      return;
    }

    if (directionsStr.startsWith("between ")) {
      // D is between E and B
      const [subLoc1Name, subLoc2Name] = directionsStr.sscanf`between ${String} and ${String}`();

      addExpression({
        terms: [
          [1, locationName],
          [-0.5, subLoc1Name],
          [-0.5, subLoc2Name],
        ],
        xEquals: 0,
        yEquals: 0,
      });
      return;
    }
  });

  const solution = solve({
    constraints,
    variables,
  });

  const locate = (location: string) => {
    return `${solution.variables.find((x) => x[0] === `${location}_X`)![1]},${solution.variables.find((x) => x[0] === `${location}_Y`)![1]}`;
  };

  return {
    partA: locate("SHOVEL"),
    partB: locate("X"),
  };
}
