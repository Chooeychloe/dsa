import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { TrialResult } from '../utils/types';

interface Props {
  data: TrialResult[];
}

const ChartNormalization: React.FC<Props> = ({ data }) => {
  const normalizedData = data.map(d => ({
    n: d.n,
    tn_n2: d.mean / Math.pow(d.n, 2),
    tn_nlogn: d.mean / (d.n * Math.log2(d.n)),
    tn_n: d.mean / d.n
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
      <h4 className="font-bold text-gray-800 mb-4">Growth Normalization Analysis</h4>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={normalizedData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="n" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="tn_n2" stroke="#ef4444" name="T(n)/n²" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="tn_nlogn" stroke="#22c55e" name="T(n)/n log n" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="tn_n" stroke="#3b82f6" name="T(n)/n" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
        <h5 className="text-xs font-bold text-green-800 uppercase mb-1">Normalization Rule</h5>
        <p className="text-[11px] text-green-900 leading-relaxed">
          The complexity class is identified by the ratio that <strong>stabilizes</strong> into a horizontal 
          line as <i>n</i> increases. If a line drops to zero, the model overestimates growth; 
          if it rises steeply, the model underestimates growth.
        </p>
      </div>
    </div>
  );
};

export default ChartNormalization;