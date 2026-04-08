import { useState } from 'react';
import type { TrialResult } from '../utils/types';

export type InputType = 'Random' | 'Sorted' | 'Reverse-Sorted';

const calculateStdDev = (trials: number[], mean: number) => {
  if (trials.length === 0) return 0;
  const variance = trials.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / trials.length;
  return Math.sqrt(variance);
};

export const useSortingTests = (sortFn: (arr: number[]) => number[]) => {
  const [results, setResults] = useState<TrialResult[]>([]);
  const [isTesting, setIsTesting] = useState(false);

  const generateData = (n: number, type: InputType): number[] => {
    const arr = Array.from({ length: n }, () => Math.floor(Math.random() * n));
    if (type === 'Sorted') return arr.sort((a, b) => a - b);
    if (type === 'Reverse-Sorted') return arr.sort((a, b) => b - a);
    return arr;
  };

  const runExperiment = async (type: InputType) => {
    setIsTesting(true);
    setResults([]);

    const sizes = type === 'Random' ? [1000, 2000, 4000, 8000, 16000] : [1000, 2000, 4000, 8000];
    const newResults: TrialResult[] = [];

    for (const n of sizes) {
      await new Promise(resolve => setTimeout(resolve, 50));

      const trials: number[] = [];
      
      try {
        for (let i = 0; i < 10; i++) {
          const testArray = generateData(n, type);
          const start = performance.now();
          sortFn([...testArray]); 
          const end = performance.now();
          trials.push(end - start);
        }

        const mean = trials.reduce((a, b) => a + b, 0) / trials.length;
        const stdDev = calculateStdDev(trials, mean);

        newResults.push({
          n,
          trials,
          mean: Number(mean.toFixed(4)),
          stdDev: Number(stdDev.toFixed(4))
        });
      } catch (error) {
        console.error(`Error at size ${n}: Possible Stack Overflow in Quick Sort Worst Case.`);
        break; 
      }
    }

    setResults(newResults);
    setIsTesting(false);
  };

  return { results, runExperiment, isTesting, setResults };
};