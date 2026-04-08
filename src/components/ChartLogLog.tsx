import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { linearRegression } from 'simple-statistics';
import type { TrialResult } from '../utils/types';

interface Props {
  data: TrialResult[];
  algorithmName: string;
}

const ChartLogLog: React.FC<Props> = ({ data, algorithmName }) => {
  const { plotData, slope } = useMemo(() => {
    const points = data.map(d => ({
      logN: Number(Math.log10(d.n).toFixed(4)),
      logT: Number(Math.log10(d.mean).toFixed(4)),
    }));

    const regressionInput = points.map(p => [p.logN, p.logT]);
    const result = linearRegression(regressionInput);
    
    let desc = "Unknown";
    if (result.m >= 1.8) desc = "Quadratic Growth (≈ n²)";
    else if (result.m > 1.1) desc = "Superlinear Growth (≈ n log n)";
    else desc = "Linear Growth (≈ n)";

    return { plotData: points, slope: result.m, interpretation: desc };
  }, [data]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-bold text-gray-800">{algorithmName} Log-Log Plot</h4>
        <div className="text-right">
          <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2 py-1 rounded border border-indigo-100">
            Slope (a) = {slope.toFixed(3)}
          </span>
        </div>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="logN" type="number" name="log n" unit="" label={{ value: 'log n', position: 'insideBottom', offset: -5 }} />
            <YAxis dataKey="logT" type="number" name="log T(n)" label={{ value: 'log T(n)', angle: -90, position: 'insideLeft' }} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name={algorithmName} data={plotData} fill="#4f46e5" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
        <h5 className="text-xs font-bold text-indigo-800 uppercase mb-1">Log-Log Interpretation</h5>
        <p className="text-[11px] text-indigo-900 leading-relaxed">
          The slope <strong>(a)</strong> represents the power of growth. In a Log-Log scale, 
          a straight line confirms the function follows <i>T(n) = n<sup>a</sup></i>. 
          Slope ≈ 1.0 implies Linear, while Slope ≈ 2.0 confirms Quadratic behavior.
        </p>
      </div>
    </div>
  );
};

export default ChartLogLog;