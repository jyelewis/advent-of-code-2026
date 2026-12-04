function minLengthFor(barcode: string) {
  // hehe cursed legal js syntax
  // keep growing string length until we find a solution that could work
  outer: for (let strLength = 1; ; strLength++) {
    const reservedChars: string[] = [];
    for (const [indexNum, char] of barcode.chars().entries()) {
      if (char === "?") {
        // can be anything, nothing to reserve in this spot
        continue;
      }

      // our pattern repeats, so every [modNum] we'll need this same char. Reserve its place
      const modNum = indexNum % strLength;
      if (reservedChars[modNum] !== undefined && reservedChars[modNum] !== char) {
        // some other char must be in this place, so this length isn't possible
        continue outer;
      }
      reservedChars[modNum] = char;
    }

    // no reserved char clashes!! We can use this strLength
    return strLength;
  }
}

export function day04(input: string) {
  return {
    partA: input.lines().map(minLengthFor).sum(),
    partB: minLengthFor(input.lines().join("")),
  };
}
