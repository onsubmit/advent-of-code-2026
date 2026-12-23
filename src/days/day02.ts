import { sortArrayBy } from '../arrayMethods';

const roygbv = 'roygbv';
const roygbvArr = [...roygbv];

export const getPartOneSolution = (input: string): string => {
  const program = parseInput(input)[0];
  let distance = 0;
  let pointer = 0;

  for (const ch of [...program]) {
    const index = roygbv.indexOf(ch);
    const delta = index - pointer;
    distance += index > pointer ? delta : roygbv.length + delta;
    pointer = index;
  }

  return distance.toString();
};

export const getPartTwoSolution = (input: string): string => {
  const program = parseInput(input)[0];
  const programArr = [...program];

  const distances: Map<string, Map<string, number>> = new Map();
  for (let i = 0; i < roygbvArr.length; i++) {
    const map = new Map<string, number>();
    distances.set(roygbvArr.at(i)!, map);
    for (let j = 0; j < roygbvArr.length; j++) {
      map.set(roygbvArr.at(j)!, j - i > 0 ? j - i : roygbv.length + j - i);
    }
  }

  const instructionAmounts: Map<string, number> = new Map();
  for (const ch of roygbvArr) {
    instructionAmounts.set(ch, programArr.filter((c) => ch === c).length);
  }

  let pointer = 0;
  let newProgram: string = '';
  while (newProgram.length !== program.length) {
    const ch = roygbvArr.at(pointer)!;
    const amount = instructionAmounts.get(ch);
    if (amount) {
      newProgram += ch;
      instructionAmounts.set(ch, amount - 1);
    } else {
      const entries = [...distances.get(ch)!.entries()];
      const sorted = sortArrayBy(entries, (e) =>
        instructionAmounts.get(e[0])! > 0 ? e[1] : Number.MIN_SAFE_INTEGER
      );
      const maxCh = sorted.at(-1)![0];
      newProgram += maxCh;
      const amount = instructionAmounts.get(maxCh)!;
      instructionAmounts.set(maxCh!, amount - 1);
      pointer = roygbv.indexOf(maxCh)!;
    }
  }

  return getPartOneSolution(newProgram);
};

const parseInput = (input: string): Array<string> => {
  const lines = input.split('\n').filter(Boolean);
  return lines;
};
