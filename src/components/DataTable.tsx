import React from 'react';
import type { TrialResult } from '../utils/types';

interface Props {
  data: TrialResult[];
  title: string;
}

const DataTable: React.FC<Props> = ({ data, title }) => {
  return (
    <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-200">
      <h3 className="text-xl font-bold mb-4 text-gray-800">{title}</h3>
      
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse text-xs">
          <thead>
            <tr className="bg-gray-100 text-gray-700">
              <th className="border p-2 text-left">n (Size)</th>
              {[...Array(10)].map((_, i) => (
                <th key={i} className="border p-2">T{i + 1}</th>
              ))}
              <th className="border p-2 font-bold bg-blue-50 text-blue-700">Mean (avg)</th>
              <th className="border p-2 bg-orange-50 text-orange-700">Std Dev (σ)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.n} className="hover:bg-gray-50 transition-colors">
                <td className="border p-2 font-bold text-gray-900">{row.n.toLocaleString()}</td>
                {row.trials.map((t, i) => (
                  <td key={i} className="border p-2 text-gray-600">{t.toFixed(3)}</td>
                ))}
                <td className="border p-2 font-bold bg-blue-50 text-blue-800">
                  {row.mean.toFixed(4)}
                </td>
                <td className="border p-2 bg-orange-50 text-orange-800">
                  {row.stdDev.toFixed(4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Statistical Explanation Section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
        <div className="p-3 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-bold text-blue-800 mb-1">Mean (Tavg)</h4>
          <p className="text-xs text-blue-700 leading-relaxed">
            The average runtime across 10 trials. This value is used for <strong>Growth Normalization</strong> 
            and <strong>Log-Log Regression</strong>. It smooths out background noise from the Windows 11 
            environment and i5-13420H CPU scheduling.
          </p>
        </div>
        
        <div className="p-3 bg-orange-50 rounded-lg">
          <h4 className="text-sm font-bold text-orange-800 mb-1">Standard Deviation (σ)</h4>
          <p className="text-xs text-orange-700 leading-relaxed">
            Measures trial consistency. A low σ indicates a stable experiment. High values suggest 
            "jitter" caused by background system interrupts or the V8 engine's JIT compilation 
            during the execution.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DataTable;