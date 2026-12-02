import "../utilities";

export function day02a(input: string) {
  let currentColour = "r";

  return input
    .chars()
    .map((nextColour) => {
      // where are we now?
      const currentIndex = "roygbv".indexOf(currentColour);
      currentColour = nextColour;

      // how many steps to get to `nextColour` from `currentIndex`?
      return "roygbvroygbv".indexOf(nextColour, currentIndex + 1) - currentIndex;
    })
    .sum();
}

export function day02b(input: string) {
  const sortedProgram = input
    .chars()
    .toSorted((a, b) => "rvbgyo".indexOf(a) - "rvbgyo".indexOf(b))
    .join("");

  return day02a(sortedProgram);
}
