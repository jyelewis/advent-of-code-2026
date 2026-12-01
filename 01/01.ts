import "../utilities";

export function day01(input: string, partB: boolean = false) {
  return input
    .lines()
    .groupBy((idNumber) => idNumber.toInt())
    .entries()
    .toArray()
    .map(([idNum, list]) => ({ idNum, count: list.length }))
    .toSorted((a, b) => (partB ? a.count - b.count : b.count - a.count))
    .map((x) => x.idNum)
    .slice(0, 3)
    .product();
}
