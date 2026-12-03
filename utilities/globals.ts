import { range as localRange } from "./range";
import { Direction as localDirection } from "./Direction";

declare global {
  var range: typeof localRange;

  var Direction: typeof localDirection;
  type Direction = localDirection;
}

(global as any).range = localRange;
(global as any).Direction = localDirection;
