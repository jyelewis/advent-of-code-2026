import "../utilities";

export function day02a(input: string) {
  let stepsTaken = 0;
  let currentColour = "r";
  const colours = "roygbv".chars();

  const program = input.chars();
  for (const nextColour of program) {
    const currentIndexInColours = colours.indexOf(currentColour);
    const nextIndex = colours.indexOf(nextColour);

    let stepsRequired = -1;
    if (nextIndex > currentIndexInColours) {
      // we can step forwards
      stepsRequired = nextIndex - currentIndexInColours;
    } else {
      // we need to go a full loop
      stepsRequired = colours.length + (nextIndex - currentIndexInColours);
    }

    stepsTaken += stepsRequired;
    currentColour = nextColour;
  }

  return stepsTaken;
}

export function day02b(input: string) {
  let availableProgramChars = input.chars();

  let stepsTaken = 0;
  let currentColour = "r";
  const colours = "roygbv".chars();

  const bestDistancesMap: Record<string, string[]> = {
    // roygbv
    r: "rvbgyo".chars(),
    o: "orvbgy".chars(),
    y: "yorvbg".chars(),
    g: "gyorvb".chars(),
    b: "bgyorv".chars(),
    v: "vbgyor".chars(),
  };

  while (availableProgramChars.length > 0) {
    const bestDistances = bestDistancesMap[currentColour]!;
    let nextColour = "";
    for (const nextBestChar of bestDistances) {
      const charIndex = availableProgramChars.indexOf(nextBestChar);
      if (charIndex === -1) {
        // we don't have any of this!! try next
        continue;
      }

      availableProgramChars.splice(charIndex, 1);
      nextColour = nextBestChar;
      break;
    }

    const currentIndexInColours = colours.indexOf(currentColour);
    const nextIndex = colours.indexOf(nextColour);

    let stepsRequired = -1;
    if (nextIndex > currentIndexInColours) {
      // we can step forwards
      stepsRequired = nextIndex - currentIndexInColours;
    } else {
      // we need to go a full loop
      stepsRequired = colours.length + (nextIndex - currentIndexInColours);
    }

    stepsTaken += stepsRequired;
    currentColour = nextColour;
  }

  return stepsTaken;
}
