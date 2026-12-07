import { Position } from "../utilities";
import { solve } from "yalps";

export function day07a(input: string) {
  const locationInstructions = input.lines().map((line) => {
    const [location, directionsStr] = line.sscanf`${String} is ${String}`();
    return { location, directionsStr };
  });

  // console.log({ locationInstructions });

  const locate = (locationName: string): Position => {
    const locInstr = locationInstructions.findOne((x) => x.location === locationName);

    if (locInstr.directionsStr.startsWith("at ")) {
      // A is at 10606,13707
      const [x, y] = locInstr.directionsStr.sscanf`at ${Number},${Number}`();
      return new Position(x, y);
    }

    if (locInstr.directionsStr.includes(" from ")) {
      // B is +17,-161 from A
      // console.log(locInstr.directionsStr);
      const [dx, dy, subLocName] = locInstr.directionsStr.sscanf`${Number},${Number} from ${String}`();
      const subLoc = locate(subLocName);
      return subLoc.move(new Direction(dx, dy));
    }

    if (locInstr.directionsStr.startsWith("between ")) {
      // D is between E and B
      const [subLoc1Name, subLoc2Name] = locInstr.directionsStr.sscanf`between ${String} and ${String}`();
      const subLoc1 = locate(subLoc1Name);
      const subLoc2 = locate(subLoc2Name);
      // half way between both
      // TODO: sus
      return new Position(Math.floor((subLoc1.x + subLoc2.x) / 2), Math.floor((subLoc1.y + subLoc2.y) / 2));
    }

    throw `Could not parse ${locInstr.directionsStr}`;
  };

  // console.log(locate("SHOVEL"));
  const shovel = locate("SHOVEL");
  return `${shovel.x},${shovel.y}`;
}

type Rule =
  | {
      loc: string;
      type: "eq";
      pos: Position;
    }
  | {
      loc: string;
      type: "between";
      subPosA: string;
      subPosB: string;
    }
  | {
      loc: string;
      type: "extruded";
      subPosNear: string;
      subPosFar: string;
    }
  | {
      loc: string;
      type: "delta";
      subPos: string;
      delta: Direction;
    };

const allowExtraRules = false;
export function day07b_v0(input: string) {
  const locationRules: Record<string, Rule[]> = {};
  const locationRulesEvery: Record<string, Rule[]> = {};
  const addRule = (location: string, rule: Rule) => {
    locationRules[location] = locationRules[location] || [];
    locationRules[location].push(rule);
  };

  const addRuleEvery = (location: string, rule: Rule) => {
    locationRulesEvery[location] = locationRulesEvery[location] || [];
    locationRulesEvery[location].push(rule);
  };

  const addRuleAll = (location: string, rule: Rule) => {
    addRule(location, rule);
    addRuleEvery(location, rule);
    if ("subPosA" in rule) {
      addRuleEvery(rule.subPosA, rule);
    }
    if ("subPosB" in rule) {
      addRuleEvery(rule.subPosB, rule);
    }
    if ("subPos" in rule) {
      addRuleEvery(rule.subPos, rule);
    }
    if ("subPosNear" in rule) {
      addRuleEvery(rule.subPosNear, rule);
    }
    if ("subPosFar" in rule) {
      addRuleEvery(rule.subPosFar, rule);
    }
  };

  input.lines().forEach((line) => {
    const [location, directionsStr] = line.sscanf`${String} is ${String}`();
    if (directionsStr.startsWith("at ")) {
      // A is at 10606,13707
      const [x, y] = directionsStr.sscanf`at ${Number},${Number}`();
      addRuleAll(location, {
        loc: location,
        type: "eq",
        pos: new Position(x, y),
      });
    }

    if (directionsStr.includes(" from ")) {
      // B is +17,-161 from A
      const [dx, dy, subLocName] = directionsStr.sscanf`${Number},${Number} from ${String}`();
      // const subLoc = locate(subLocName);
      // return subLoc.move(new Direction(dx, dy));
      addRuleAll(location, {
        loc: location,
        type: "delta",
        subPos: subLocName,
        delta: new Direction(dx, dy),
      });

      // add the reverse rule
      addRuleAll(subLocName, {
        loc: subLocName,
        type: "delta",
        subPos: location,
        delta: new Direction(-dx, -dy),
      });
    }

    if (directionsStr.startsWith("between ")) {
      // D is between E and B
      const [subLoc1Name, subLoc2Name] = directionsStr.sscanf`between ${String} and ${String}`();
      addRuleAll(location, {
        loc: location,
        type: "between",
        subPosA: subLoc1Name,
        subPosB: subLoc2Name,
      });

      addRuleAll(subLoc1Name, {
        loc: subLoc1Name, // A
        type: "extruded",
        subPosNear: location, // B
        subPosFar: subLoc2Name, // C
      });
      addRuleAll(subLoc2Name, {
        loc: subLoc2Name, // C
        type: "extruded",
        subPosNear: location, // B
        subPosFar: subLoc1Name, // A
      });
    }
  });

  // console.log({ locationInstructions });
  const locatingStack = new Set<string>();

  const locate = (locationName: string): null | Position => {
    if (locatingStack.has(locationName)) {
      // circular, bail
      return null;
    }

    locatingStack.add(locationName);

    console.log(`locating, ${locationName}`);
    // try simple forward rules first
    const rules = locationRules[locationName] || [];
    for (const rule of rules) {
      console.log("checking rule", JSON.stringify(rule));
      switch (rule.type) {
        case "eq": {
          console.log(`Successfully located ${locationName}`);
          locatingStack.delete(locationName);
          return rule.pos;
        }
        case "delta": {
          const res = locate(rule.subPos)?.move(rule.delta);
          if (!res) {
            continue;
          }
          locatingStack.delete(locationName);
          console.log(`Successfully located ${locationName}`);
          return res;
        }
        case "between": {
          const posA = locate(rule.subPosA);
          const posB = locate(rule.subPosB);
          if (!posA || !posB) {
            continue;
          }
          locatingStack.delete(locationName);
          console.log(`Successfully located ${locationName}`);
          return new Position((posA.x + posB.x) / 2, (posA.y + posB.y) / 2);
        }
        case "extruded": {
          const subPosNear = locate(rule.subPosNear);
          const subPosFar = locate(rule.subPosFar);
          if (!subPosNear || !subPosFar) {
            continue;
          }
          // far -> near
          locatingStack.delete(locationName);
          console.log(`Successfully located ${locationName}`);
          const delta = new Direction(subPosNear.x - subPosFar.x, subPosNear.y - subPosFar.y);
          return subPosNear.move(delta);
        }
        default: {
          throw new Error("Invalid rule");
        }
      }
    }

    if (rules.length === 0) {
      console.log(`No fwd rules for ${locationName}`);
    } else {
      console.log("Tried every rule, all failed", locationName);
    }

    // knownDudLocations.add(locationName);

    // console.log(locationRulesEvery[locationName]);

    // throw new Error(`Flail ${locationName}`);
    return null;
  };

  // manually chasing 'NDSMC'
  // console.log("RGFBB", locationRulesEvery["RGFBB"]);
  // console.log("WV", locationRulesEvery["WV"]);
  // console.log("PC", locationRulesEvery["PC"]);
  // console.log("VC", locationRulesEvery["VC"]);
  // console.log("JHHD", locationRulesEvery["JHHD"]);
  // console.log("WCWNWF", locationRulesEvery["WCWNWF"]);

  // console.log(locate("KRW"));

  // console.log(locate("SHOVEL"));
  console.log(locate("X"));

  // console.log(locate("HVVBM"));
  // console.log(locate("QDTF"));

  return 123;
}

export function day07b(input: string) {
  const constraints = {} as any;
  const variables = {} as any;
  const integers = [] as any;

  const addVarCoef = (location: string, row: string, coef: number) => {
    variables[location] = variables[location] || {};
    variables[location][row] = (variables[location][row] || 0) + coef;
  };

  input.lines().forEach((line, idx) => {
    const [locationName, directionsStr] = line.sscanf`${String} is ${String}`();

    if (directionsStr.startsWith("at ")) {
      // A is at 10606,13707
      const [x, y] = directionsStr.sscanf`at ${Number},${Number}`();
      constraints[`${locationName}_X`] = { equal: x };
      constraints[`${locationName}_Y`] = { equal: y };
      // variables[`${locationName}_X`] = {
      //   ...(variables[`${locationName}_X`] || {}),
      //   [`${locationName}_X`]: 1,
      // };
      // variables[`${locationName}_Y`] = {
      //   ...(variables[`${locationName}_Y`] || {}),
      //   [`${locationName}_Y`]: 1,
      // };
      addVarCoef(`${locationName}_X`, `${locationName}_X`, 1);
      addVarCoef(`${locationName}_Y`, `${locationName}_Y`, 1);
      return;
    }

    if (directionsStr.includes(" from ")) {
      // B is +17,-161 from A
      // console.log(locInstr.directionsStr);
      const [dx, dy, subLocName] = directionsStr.sscanf`${Number},${Number} from ${String}`();
      constraints[`${idx}_delta_dx_${dx}`] = { equal: dx };
      constraints[`${idx}_delta_dy_${dy}`] = { equal: dy };

      addVarCoef(`${locationName}_X`, `${idx}_delta_dx_${dx}`, 1);
      addVarCoef(`${locationName}_Y`, `${idx}_delta_dy_${dy}`, 1);

      addVarCoef(`${subLocName}_X`, `${idx}_delta_dx_${dx}`, -1);
      addVarCoef(`${subLocName}_Y`, `${idx}_delta_dy_${dy}`, -1);

      // variables[`${locationName}_X`] = {
      //   ...(variables[`${locationName}_X`] || {}),
      //   [`${idx}_delta_${dx}`]: 1,
      //   [`${subLocName}_X`]: 1,
      // };
      // variables[`${locationName}_Y`] = {
      //   ...(variables[`${locationName}_Y`] || {}),
      //   [`${idx}_delta_${dy}`]: 1,
      //   [`${subLocName}_Y`]: 1,
      // };
      return;
    }

    if (directionsStr.startsWith("between ")) {
      // D is between E and B
      const [subLoc1Name, subLoc2Name] = directionsStr.sscanf`between ${String} and ${String}`();
      constraints[`${idx}_x_0`] = { equal: 0 };
      constraints[`${idx}_y_0`] = { equal: 0 };

      addVarCoef(`${locationName}_X`, `${idx}_x_0`, 1);
      addVarCoef(`${subLoc1Name}_X`, `${idx}_x_0`, -0.5);
      addVarCoef(`${subLoc2Name}_X`, `${idx}_x_0`, -0.5);

      addVarCoef(`${locationName}_Y`, `${idx}_y_0`, 1);
      addVarCoef(`${subLoc1Name}_Y`, `${idx}_y_0`, -0.5);
      addVarCoef(`${subLoc2Name}_Y`, `${idx}_y_0`, -0.5);

      // variables[`${locationName}_X`] = {
      //   ...(variables[`${locationName}_X`] || {}),
      //   [`${subLoc1Name}_X`]: 0.5,
      //   [`${subLoc2Name}_X`]: 0.5,
      // };
      // variables[`${locationName}_Y`] = {
      //   ...(variables[`${locationName}_Y`] || {}),
      //   [`${subLoc1Name}_Y`]: 0.5,
      //   [`${subLoc2Name}_Y`]: 0.5,
      // };
      return;
    }
  });

  // console.log(constraints, variables, integers);
  const solution = solve({
    direction: "minimize" as const,
    objective: "SHOVEL_X",
    constraints,
    variables,
    integers,
  });

  // console.log(solution.variables.find((x) => x[0] === "SHOVEL_X"));
  // console.log(solution.variables.find((x) => x[0] === "SHOVEL_Y"));
  // console.log(solution.variables.find((x) => x[0] === "X_X"));
  // console.log(solution.variables.find((x) => x[0] === "X_Y"));

  // console.log(locate("SHOVEL"));
  return `${solution.variables.find((x) => x[0] === "X_X")![1]},${solution.variables.find((x) => x[0] === "X_Y")![1]}`;
}
