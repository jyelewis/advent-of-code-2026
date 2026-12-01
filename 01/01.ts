import "../utilities";

export function day01(input: string, partB: boolean = false) {
  return (
    input
      .lines()
      // count number of times each ID appears
      .reduce(
        (counts, idNumber) => counts.set(idNumber.toInt(), (counts.get(idNumber.toInt()) || 0) + 1),
        new Map<number, number>(),
      )
      // convert to an array & sort by # occurrences
      .entries()
      .toArray()
      .toSorted(([, countA], [, countB]) => (partB ? countA - countB : countB - countA))
      // drop counts, leave only ID numbers
      .map((x) => x[0])
      // product of top 3 ID numbers
      .slice(0, 3)
      .product()
  );
}
