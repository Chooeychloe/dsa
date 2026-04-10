import React from 'react';
import type { TrialResult } from '../utils/types';

interface Props {
  data: TrialResult[];
  algorithmName: string;
}

const NormalizationAnalysis: React.FC<Props> = ({ data, algorithmName }) => {
  const rows = data.map(d => ({
    n: d.n,
    n1: d.mean / d.n,
    nlogn: d.mean / (d.n * Math.log2(d.n)),
    n2: d.mean / Math.pow(d.n, 2)
  }));

  const findMostStable = () => {
    const columns = {
      "O(n)": rows.map(r => r.n1),
      "O(n log n)": rows.map(r => r.nlogn),
      "O(n²)": rows.map(r => r.n2)
    };

    let bestClass = "";
    let lowestCV = Infinity;

    Object.entries(columns).forEach(([label, values]) => {
      const mean = values.reduce((a, b) => a + b, 0) / values.length;
      const stdDev = Math.sqrt(values.reduce((s, v) => s + Math.pow(v - mean, 2), 0) / values.length);
      const cv = stdDev / mean; 

      if (cv < lowestCV) {
        lowestCV = cv;
        bestClass = label;
      }
    });

    return bestClass;
  };

  const empiricalClass = findMostStable();

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-gray-800">{algorithmName} Normalization</h3>
        <span className="text-[10px] font-mono bg-gray-100 px-2 py-1 rounded">Part VI Analysis</span>
      </div>
      
      <table className="w-full text-[10px] text-left mb-6 border-collapse">
        <thead className="bg-slate-50 text-slate-500 uppercase">
          <tr>
            <th className="p-2 border-b">n</th>
            <th className={`p-2 border-b ${empiricalClass === 'O(n)' ? 'bg-green-50 text-green-700' : ''}`}>T(n)/n</th>
            <th className={`p-2 border-b ${empiricalClass === 'O(n log n)' ? 'bg-green-50 text-green-700' : ''}`}>T(n)/(n log n)</th>
            <th className={`p-2 border-b ${empiricalClass === 'O(n²)' ? 'bg-green-50 text-green-700' : ''}`}>T(n)/n²</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.n} className="border-b">
              <td className="p-2 font-bold bg-slate-50/50">{row.n}</td>
              <td className={`p-2 ${empiricalClass === 'O(n)' ? 'font-bold text-green-600' : ''}`}>{row.n1.toFixed(6)}</td>
              <td className={`p-2 ${empiricalClass === 'O(n log n)' ? 'font-bold text-green-600' : ''}`}>{row.nlogn.toFixed(6)}</td>
              <td className={`p-2 ${empiricalClass === 'O(n²)' ? 'font-bold text-green-600' : ''}`}>{row.n2.toFixed(8)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-xs text-green-800 leading-relaxed">
          <strong>Stability Detection:</strong> The ratio column for <strong>{empiricalClass}</strong> shows the lowest relative variance across all input sizes. 
          This provides empirical evidence that the algorithm's runtime grows at a 
          <span className="underline decoration-2 ml-1">{empiricalClass === 'O(n log n)' ? 'Linearithmic' : 'Quadratic'}</span> rate.
        </p>
      </div>
    </div>
  );
};

export default NormalizationAnalysis;