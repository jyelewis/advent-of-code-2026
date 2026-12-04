export class Direction {
  constructor(
    public dx: number,
    public dy: number,
  ) {
    if (dx === 0 && dy === 0) {
      throw new Error("Invalid direction [dx: 0; dy: 0]");
    }

    // snap to defaults where possible so we can check with dir === Direction.UP
    if (Direction.UP && this.equals(Direction.UP)) return Direction.UP;
    if (Direction.RIGHT && this.equals(Direction.RIGHT)) return Direction.RIGHT;
    if (Direction.DOWN && this.equals(Direction.DOWN)) return Direction.DOWN;
    if (Direction.LEFT && this.equals(Direction.LEFT)) return Direction.LEFT;
    return this;
  }

  rotate90CW() {
    return new Direction(-this.dy, this.dx);
  }

  rotate90CCW() {
    return new Direction(this.dy, -this.dx);
  }

  rotate180() {
    return new Direction(-this.dx, -this.dy);
  }

  toString() {
    const char = this.toChar();
    if (char !== "?") {
      return `[${char}]`;
    }

    return `[dx:${this.dx} ; dy: ${this.dy}]`;
  }

  get key() {
    return `${this.dx},${this.dy}`;
  }

  equals(other: Direction) {
    return this.dx === other.dx && this.dy === other.dy;
  }

  get isStraight() {
    return this.dx === 0 || this.dy === 0;
  }

  static fromChar(directionChar: string): Direction {
    switch (directionChar) {
      case "^":
        return Direction.UP;
      case "v":
        return Direction.DOWN;
      case "<":
        return Direction.LEFT;
      case ">":
        return Direction.RIGHT;
      default:
        throw new Error(`Unknown direction character: ${directionChar}`);
    }
  }

  toChar() {
    switch (true) {
      case this.equals(Direction.UP):
        return "^";
      case this.equals(Direction.DOWN):
        return "v";
      case this.equals(Direction.LEFT):
        return "<";
      case this.equals(Direction.RIGHT):
        return ">";
      default:
        return "?";
    }
  }

  static UP = new Direction(0, -1);
  static DOWN = new Direction(0, 1);
  static LEFT = new Direction(-1, 0);
  static RIGHT = new Direction(1, 0);

  static NORTH = this.UP;
  static SOUTH = this.DOWN;
  static WEST = this.LEFT;
  static EAST = this.RIGHT;

  static UP_LEFT = new Direction(-1, -1);
  static UP_RIGHT = new Direction(1, -1);
  static DOWN_LEFT = new Direction(-1, 1);
  static DOWN_RIGHT = new Direction(1, 1);

  static CARDINAL = [this.UP, this.DOWN, this.LEFT, this.RIGHT];
  static DIAGONAL = [this.UP_LEFT, this.UP_RIGHT, this.DOWN_LEFT, this.DOWN_RIGHT];
  static ALL = [...this.CARDINAL, ...this.DIAGONAL];
}
