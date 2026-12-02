import { multiplyArray, sortArrayBy } from '../arrayMethods';

export const getPartOneSolution = (input: string): string => {
  const lines = parseInput(input);

  const map = new Map<number, number>();
  const threeMostCommonIds: Set<number> = new Set();
  let minMostCommon: { value: number; occurrences: number } | null = null;

  function updateMinMostCommon(): void {
    const mostCommonOccurrences = [...threeMostCommonIds].map((value) => ({
      value,
      occurrences: map.get(value),
    }));
    minMostCommon = mostCommonOccurrences.reduce(
      (acc, curr) => (curr.occurrences < acc.occurrences ? curr : acc),
      mostCommonOccurrences[0] || undefined
    );
  }

  for (const line of lines) {
    const number = parseInt(line, 10);
    const occurrences = map.has(number) ? map.get(number) + 1 : 1;
    map.set(number, occurrences);

    if (threeMostCommonIds.size < 3) {
      // Seed the set of the 3 most common ids.
      threeMostCommonIds.add(number);
    } else {
      if (minMostCommon === null) {
        updateMinMostCommon();
      }

      if (occurrences > minMostCommon.occurrences) {
        threeMostCommonIds.delete(minMostCommon.value);
        threeMostCommonIds.add(number);
        updateMinMostCommon();
      }
    }
  }

  return multiplyArray([...threeMostCommonIds.values()]).toString();
};

export const getPartTwoSolution = (input: string): string => {
  const lines = parseInput(input);

  const map = new Map<number, number>();

  for (const line of lines) {
    const number = parseInt(line, 10);
    const occurrences = map.has(number) ? map.get(number) + 1 : 1;
    map.set(number, occurrences);
  }

  const arr = sortArrayBy([...map.entries()], ([_, occurrences]) => occurrences);
  return multiplyArray([arr[0][0], arr[1][0], arr[2][0]]).toString();
};

const parseInput = (input: string): Array<string> => {
  const lines = input.split('\n').filter(Boolean);
  return lines;
};
