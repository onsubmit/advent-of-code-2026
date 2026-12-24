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
  return '';
};

const parseInput = (input: string): Array<string> => {
  const lines = input.split('\n').filter(Boolean);
  return lines;
};
