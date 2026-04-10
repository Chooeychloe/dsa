export const getMean = (numbers: number[]) => 
  numbers.reduce((a, b) => a + b, 0) / numbers.length;

export const getStdDev = (numbers: number[]) => {
  const mean = getMean(numbers);
  const variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
  return Math.sqrt(variance);
};

export const calculateLogLogSlope = (data: { n: number; mean: number }[]) => {
  if (data.length < 2) return 0;

  const validData = data.filter(d => d.mean > 0);
  
  const x = validData.map(d => Math.log10(d.n));
  const y = validData.map(d => Math.log10(d.mean));

  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0);

  const slopeA = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  
  return Number(slopeA.toFixed(3));
};