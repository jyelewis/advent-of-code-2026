export function day08(seed: string, pwStart: number, pwLength: number) {
  const charAt = (pos: number): string => {
    if (pos < seed.length) {
      return seed.charAt(pos);
    }

    // what "n" segment is this char in?
    const n = Math.floor((Math.sqrt(8 * (pos - seed.length) + 1) - 1) / 2) + 1;
    const startOfN = 0.5 * (n - 1) * n + seed.length;

    // how many chars into our N are we?
    const sequenceWithinN = pos - startOfN;

    // where in the full stream is this character sampled from?
    const sampledFrom = 2 * n - 2 - sequenceWithinN;

    // weeeee
    return charAt(sampledFrom);
  };

  // sample every character in our password
  return range(pwStart - 1, pwStart + pwLength - 2)
    .map(charAt)
    .join("");
}
