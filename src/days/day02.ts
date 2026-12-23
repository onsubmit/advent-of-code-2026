export const getPartOneSolution = (input: string): string => {
  const program = parseInput(input)[0];
  let distance = 0;
  let pointer = 0;
  const roygbv = 'roygbv';

  for (const ch of [...program]) {
    const index = roygbv.indexOf(ch);
    const delta = index - pointer;
    distance += index > pointer ? delta : roygbv.length + delta;
    pointer = index;
  }

  return distance.toString();
};

export const getPartTwoSolution = (input: string): string => {
  const lines = parseInput(input);
  return lines.toString();
};

const parseInput = (input: string): Array<string> => {
  const lines = input.split('\n').filter(Boolean);
  return lines;
};
