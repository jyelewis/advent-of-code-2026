export function day05a(input: string) {
  const buttonsStrs = input.split(" ").map((str) => str.substring(1, str.length - 1));
  const nums = new Set<number>();

  // this doesn't consider pressing 0, 1, or 2 buttons, but the solution still works...
  for (const opA of buttonsStrs) {
    for (const opB of buttonsStrs) {
      for (const opC of buttonsStrs) {
        const valA = pressButton(0, opA);
        const valB = pressButton(valA, opB);
        const valC = pressButton(valB, opC);
        nums.add(valC);
      }
    }
  }

  return nums.values().toArray().sum();
}

export function day05b(input: string) {
  const buttonsStrs = input.split(" ").map((str) => str.substring(1, str.length - 1));
  const nums = new Set<number>();

  const searchFrom = (baseVal: number) => {
    for (const button of buttonsStrs) {
      const nextVal = pressButton(baseVal, button);
      if (nextVal <= 9999 && !nums.has(nextVal)) {
        // novel number, within valid range, search further
        nums.add(nextVal);
        searchFrom(nextVal);
      }
    }
  };

  searchFrom(0);

  return nums.values().toArray().sum();
}

function pressButton(val: number, button: string): number {
  switch (true) {
    case button === "oct":
      return val.toString(8).toInt();
    case button === "bksp":
      return val > 9 ? val.toString().slice(0, -1).toInt() : 0;
    case button.startsWith("*"):
      return val * button.substring(1).toInt();
    case button.startsWith("/"):
      return Math.floor(val / button.substring(1).toInt());
    case button.includes("->"):
      return (
        val
          .toString()
          // @ts-ignore
          .replaceAll(...button.split("->"))
          .toInt()
      );
    default:
      return (val.toString() + button).toInt();
  }
}
