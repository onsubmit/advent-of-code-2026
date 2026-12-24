import { Coordinate } from '../coordinate';
import { TwoDimensionalArray } from '../twoDimensionalArray';

export const getPartOneSolution = (input: string): string => {
  let numSquares = 0;
  const map = new TwoDimensionalArray(input, (ch) => ch);
  for (let r = 0; r < map.numRows; r++) {
    for (let c = 0; c < map.numColumns - 1; c++) {
      if (map.at(r, c) === '.') {
        continue;
      }

      const possibleWidths: Array<number> = [];
      for (let c2 = c + 1; c2 < map.numColumns; c2++) {
        if (map.at(r, c2) === '#') {
          possibleWidths.push(c2 - c);
        }
      }

      for (const width of possibleWidths) {
        if (map.at(r + width, c) == '#' && map.at(r + width, c + width) === '#') {
          numSquares++;
        }
      }
    }
  }

  return numSquares.toString();
};

export const getPartTwoSolution = (input: string): string => {
  const map = new TwoDimensionalArray(input, (ch) => ch);
  const squares: Array<Array<Coordinate>> = [];

  for (let r = 0; r < map.numRows; r++) {
    for (let c = 0; c < map.numColumns - 1; c++) {
      if (map.at(r, c) === '.') {
        continue;
      }

      const corner1 = new Coordinate(r, c);
      for (let r2 = r; r2 < map.numRows; r2++) {
        for (let c2 = c; c2 < map.numColumns; c2++) {
          if (r == r2 && c === c2) continue;
          if (map.at(r2, c2) === '.') {
            continue;
          }

          const rowDelta = r2 - r;
          const colDelta = c2 - c;

          const corner2 = new Coordinate(r2, c2);
          const corner3 = new Coordinate(corner2.row + colDelta, corner2.column - rowDelta);
          const corner4 = new Coordinate(corner3.row - rowDelta, corner3.column - colDelta);

          const corners = [corner1, corner2, corner3, corner4];
          if (
            map.atCoordinate(corner3) === '#' &&
            map.atCoordinate(corner4) === '#' &&
            !squares.find((square) =>
              corners.every((corner) => square.find((square) => square.equals(corner)))
            )
          ) {
            squares.push(corners);
          }
        }
      }
    }
  }

  return squares.length.toString();
};
