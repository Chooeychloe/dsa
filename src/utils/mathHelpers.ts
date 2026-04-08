export const getMean = (numbers: number[]) => 
  numbers.reduce((a, b) => a + b, 0) / numbers.length;

export const getStdDev = (numbers: number[]) => {
  const mean = getMean(numbers);
  const variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
  return Math.sqrt(variance);
};