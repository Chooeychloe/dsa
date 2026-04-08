import React from 'react';

interface Props {
  algorithmA: string;
  algorithmB: string;
}

const AlgorithmCard: React.FC<Props> = ({ algorithmA, algorithmB }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-indigo-500">
      <h3 className="text-lg font-bold text-gray-800 mb-4">System & Study Configuration</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        {/* Hardware Specs - Part III Requirement */}
        <div className="space-y-2">
          <p className="font-semibold text-indigo-600 uppercase tracking-wider text-xs">Environment</p>
          <ul className="space-y-1 text-gray-600">
            <li><strong>CPU:</strong> Intel Core i5-13420H</li>
            <li><strong>RAM:</strong> 16GB</li>
            <li><strong>OS:</strong> Windows 11</li>
            <li><strong>Compiler:</strong> V8 Engine / TypeScript 5.x</li>
          </ul>
        </div>

        {/* Algorithm Selection - Part I Requirement */}
        <div className="space-y-2">
          <p className="font-semibold text-indigo-600 uppercase tracking-wider text-xs">Selected Algorithms</p>
          <ul className="space-y-1 text-gray-600">
            <li><strong>Algorithm A:</strong> {algorithmA} </li>
            <li><strong>Algorithm B:</strong> {algorithmB} </li>
            <li><strong>Protocol:</strong> 5 Warm-ups, 10 Trials per size</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AlgorithmCard;