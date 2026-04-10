import React from 'react';

interface Props {
  algorithmA: string;
  algorithmB: string;
  trials: number; 
}

const AlgorithmCard: React.FC<Props> = ({ algorithmA, algorithmB, trials }) => {
  const isDev = import.meta.env.DEV;
  
  const processor = import.meta.env.VITE_PROCESSOR_NAME || (isDev ? "Local Host" : "Cloud Instance");

  return (
    <div className={`bg-white p-6 rounded-xl shadow-md border-t-4 ${isDev ? 'border-indigo-500' : 'border-emerald-500'}`}>
      <h3 className="text-lg font-bold text-gray-800 mb-4">System & Study Configuration</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div className="space-y-2">
          <p className="font-semibold text-indigo-600 uppercase tracking-wider text-xs">Environment Metadata</p>
          <ul className="space-y-1 text-gray-600">
            <li><strong>CPU:</strong> {processor}</li>
            <li><strong>Runtime:</strong> {isDev ? "Nitro V Development" : "Production V8 Engine"}</li>
            <li><strong>Concurrency:</strong> {navigator.hardwareConcurrency || "Unknown"} Threads</li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-indigo-600 uppercase tracking-wider text-xs">Experimental Protocol</p>
          <ul className="space-y-1 text-gray-600">
            <li><strong>Algorithm A:</strong> {algorithmA} </li>
            <li><strong>Algorithm B:</strong> {algorithmB} </li>
            <li><strong>Trials:</strong> {trials} per size (Amortized)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmCard;