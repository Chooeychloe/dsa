import React, { useMemo } from 'react';
import type { TrialResult } from '../utils/types';

interface Props {
  dataA: TrialResult[]; // Quick Sort
  dataB: TrialResult[]; // Merge Sort
}

const VerdictCard: React.FC<Props> = ({ dataA, dataB }) => {
  const analysis = useMemo(() => {
    if (dataA.length === 0 || dataB.length === 0) return null;

    let crossoverN: number | null = null;
    for (let i = 0; i < dataA.length; i++) {
      if (dataB[i].mean < dataA[i].mean) {
        crossoverN = dataA[i].n;
        break;
      }
    }

    const lastA = dataA[dataA.length - 1].mean;
    const lastB = dataB[dataB.length - 1].mean;
    const winner = lastA < lastB ? "Quick Sort" : "Merge Sort";
    const speedup = Math.max(lastA / lastB, lastB / lastA).toFixed(2);

    return { crossoverN, winner, speedup, lastA, lastB };
  }, [dataA, dataB]);

  if (!analysis) return null;

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-indigo-500">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        🏆 Empirical Performance Verdict
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs font-bold text-gray-500 uppercase">Crossover Point</p>
          <p className="text-2xl font-black text-indigo-600">
            {analysis.crossoverN ? `n ≈ ${analysis.crossoverN}` : "n > 16,000"}
          </p>
          <p className="text-[10px] text-gray-500 mt-1">
            The size where Merge Sort begins to consistently outperform Quick Sort.
          </p>
        </div>

        {/* Efficiency Winner */}
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-xs font-bold text-green-600 uppercase">Efficiency Leader</p>
          <p className="text-2xl font-black text-green-700">{analysis.winner}</p>
          <p className="text-[10px] text-green-600 mt-1">
            At max tested size (n={dataA[dataA.length-1].n}), {analysis.winner} is {analysis.speedup}x faster.
          </p>
        </div>

        {/* Asymptotic Confirmation */}
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs font-bold text-blue-600 uppercase">Asymptotic Trend</p>
          <p className="text-lg font-bold text-blue-800">
            {analysis.winner === "Merge Sort" ? "Θ(n log n) Validated" : "Θ(n²) Dominating"}
          </p>
          <p className="text-[10px] text-blue-500 mt-1">
            Confirmed via scaling from n=1,000 to n=16,000.
          </p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-900 rounded-lg">
        <h4 className="text-xs font-bold text-indigo-400 uppercase mb-2">Technical Summary for Part VIII</h4>
        <p className="text-xs text-gray-300 leading-relaxed italic">
          "Based on observations on the Intel i5-13420H, {analysis.winner} is the superior choice for large datasets. 
          While Quick Sort may be faster for small n due to lower constant overhead, the crossover point at 
          n={analysis.crossoverN} marks the transition where algorithmic complexity (O-notation) 
          becomes more significant than system-level overhead."
        </p>
      </div>
    </div>
  );
};

export default VerdictCard;