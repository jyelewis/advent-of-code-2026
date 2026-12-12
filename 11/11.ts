import assert from "node:assert";

// TODO: clean me up

interface Conditional {
  direction: "<" | ">";
  n: number;
}
function conditionalPasses(acc: number, conditional: Conditional): boolean {
  if (conditional.direction === ">" && acc <= conditional.n) {
    return false;
  }
  if (conditional.direction === "<" && acc >= conditional.n) {
    return false;
  }
  return true;
}

interface Instruction {
  conditional: Conditional | null;
  invertAcc: boolean;
  n: number;
  line: string;
}

export function day11a(input: string) {
  const instructions: Instruction[] = input.lines().map((line) => {
    const [exprStr, ifStr] = line.substring("acc = ".length).split(" if ");

    let conditional = null;
    if (ifStr !== undefined) {
      conditional = {
        direction: ifStr.includes("<") ? "<" : ">",
        n: ifStr.substring("acc > ".length).toInt(),
      };
    }

    if (exprStr.includes("- acc")) {
      // acc = n - acc
      const n = exprStr.substring(0, exprStr.length - " - acc".length).toInt();
      return {
        invertAcc: true,
        n,
        conditional,
        line,
      } as Instruction;
    } else {
      const n = exprStr.substring("acc + ".length).toInt();
      return {
        invertAcc: false,
        n,
        conditional,
        line,
      } as Instruction;
    }
  });

  let acc = 2026;
  for (const instr of instructions) {
    if (instr.conditional && !conditionalPasses(acc, instr.conditional)) {
      continue;
    }

    if (instr.invertAcc) {
      acc = -acc;
    }

    acc += instr.n;
  }

  return acc;
}

/// ----------------------------------------
// range util things
interface Range {
  min: number;
  max: number;
  src?: string;
}
/// ----------------------------------------

function runInstructionBackwards(instr: Instruction, outputRange: Range): Range[] {
  // assuming the conditional passes, what input range would produce this output range?
  const inputRange = { min: 0, max: 0 };
  if (instr.invertAcc) {
    // nextAcc = 4765 - prevAcc
    // prevAcc = -nextAcc + 4765
    inputRange.max = -outputRange.min + instr.n;
    inputRange.min = -outputRange.max + instr.n;
  } else {
    // nextAcc = prevAcc + 359
    // prevAcc = nextAcc - 359
    inputRange.min = outputRange.min - instr.n;
    inputRange.max = outputRange.max - instr.n;
  }

  assert(inputRange.min <= inputRange.max);

  if (instr.conditional === null) {
    // easy, we're done, direct mapping
    return [inputRange];
  }

  const inputRanges: Range[] = [];

  // split at the conditional
  // case 1: a portion of our outputRange is outside the conditional, we can always get there by passing it in (instr is noop)
  // some of our output range can be achieved by passing in the values as they were
  // console.log(222, { outputRange, inputRange });

  // acc = acc + 5 if acc < 10
  // needs output 0-20
  // needs output 15-20
  if (instr.conditional.direction === "<" && outputRange.max >= instr.conditional.n) {
    inputRanges.push({
      min: Math.max(instr.conditional.n, outputRange.min),
      max: outputRange.max,
    });
    assert(instr.conditional.n <= outputRange.max);
  }
  // acc = acc + 5 if acc < 10
  // needs output 0-20
  if (instr.conditional.direction === ">" && outputRange.min <= instr.conditional.n) {
    inputRanges.push({
      min: outputRange.min,
      max: Math.min(instr.conditional.n, outputRange.max),
    });
    assert(outputRange.min <= instr.conditional.n);
  }

  // case 2: our inputRange must be truncated
  if (instr.conditional.direction === ">") {
    inputRange.min = Math.max(inputRange.min, instr.conditional.n + 1);
  }
  if (instr.conditional.direction === "<") {
    inputRange.max = Math.min(inputRange.max, instr.conditional.n - 1);
  }
  if (inputRange.min <= inputRange.max) {
    inputRanges.push(inputRange);
  }

  return inputRanges;
}

export function mergeRanges(ranges: Range[]): Range[] {
  const sorted = ranges.toSorted((a, b) => a.min - b.min);

  const merged: Range[] = [];
  let current: Range = { min: sorted[0].min, max: sorted[0].max };

  for (let i = 1; i < sorted.length; i++) {
    const r = sorted[i];
    if (r.min <= current.max + 1) {
      // extend the current range
      if (r.max > current.max) current.max = r.max;
    } else {
      merged.push(current);
      current = { min: r.min, max: r.max };
    }
  }
  merged.push(current);

  return merged;
}

export function day11b(input: string) {
  const instructions: Instruction[] = input.lines().map((line) => {
    const [exprStr, ifStr] = line.substring("acc = ".length).split(" if ");

    let conditional = null;
    if (ifStr !== undefined) {
      conditional = {
        direction: ifStr.includes("<") ? "<" : ">",
        n: ifStr.substring("acc > ".length).toInt(),
      };
    }

    if (exprStr.includes("- acc")) {
      // acc = n - acc
      const n = exprStr.substring(0, exprStr.length - " - acc".length).toInt();
      return {
        invertAcc: true,
        n,
        conditional,
        line,
      } as Instruction;
    } else {
      const n = exprStr.substring("acc + ".length).toInt();
      return {
        invertAcc: false,
        n,
        conditional,
        line,
      } as Instruction;
    }
  });

  // ranges inclusive
  let nextAccsRanges = [{ min: 2026, max: 2026 }];
  for (const instr of instructions.reverse()) {
    // console.log(instr.line, nextAccsRanges.length);
    const newNextAccsRanges = [];
    for (const nextAccRange of nextAccsRanges) {
      const inputRanges = runInstructionBackwards(instr, nextAccRange);
      newNextAccsRanges.push(...inputRanges);
    }

    nextAccsRanges = mergeRanges(newNextAccsRanges);
  }

  return nextAccsRanges.map((r) => r.max - r.min + 1).sum();
}
