export interface TrialResult {
  n: number;
  trials: number[]; 
  mean: number;
  stdDev: number;
}

export interface EmpiricalData {
  algorithmName: string;
  results: TrialResult[];
}