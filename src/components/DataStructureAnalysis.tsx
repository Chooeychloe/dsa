import React from 'react';

const DataStructureAnalysis: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 mt-10">
      <h3 className="text-2xl font-black text-gray-800 mb-6 border-b pb-2">
    Data Structure Investigation
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Section 1 & 3: Selection and Characteristics */}
        <div className="space-y-6">
          <section>
            <h4 className="font-bold text-indigo-700 uppercase text-xs mb-3 tracking-widest">1. Data Structure Used for Input</h4>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-gray-100 text-gray-400 rounded-full line-through text-sm">Static Array</span>
              <span className="px-4 py-1 bg-indigo-600 text-white rounded-full text-sm font-bold shadow-md">Dynamic Array (TypeScript/JS Array)</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-400 rounded-full line-through text-sm">Linked List</span>
            </div>
          </section>

          <section>
            <h4 className="font-bold text-indigo-700 uppercase text-xs mb-3 tracking-widest">3. Access Characteristics</h4>
            <ul className="grid grid-cols-2 gap-y-3">
              <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="text-green-600 font-bold">✓</span> Random Access
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="text-green-600 font-bold">✓</span> Sequential Access
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <span className="text-green-600 font-bold">✓</span> Auxiliary Arrays
              </li>
              <li className="flex items-center gap-2 text-sm font-medium text-gray-400 italic">
                <span className="text-gray-300">✗</span> Heap Structure
              </li>
            </ul>
          </section>

          <section className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <h4 className="font-bold text-gray-800 text-xs mb-2 italic underline">2. Justification for Choice</h4>
            <p className="text-[11px] text-gray-600 leading-relaxed">
              TypeScript arrays were chosen due to their native implementation in the V8 engine, 
              providing near-native performance for <strong>index-based operations</strong>. 
              The dynamic resizing capability handles geometric scaling ($n=1,000$ to $16,000$) 
              without manual memory reallocation, ensuring experimental consistency.
            </p>
          </section>
        </div>

        {/* Section 4: Data Structure Impact Analysis */}
        <div className="space-y-4">
          <h4 className="font-bold text-indigo-700 uppercase text-xs tracking-widest">4. Data Structure Impact Analysis</h4>
          
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-xs font-black text-blue-800 uppercase">Access Cost</p>
              <p className="text-[11px] text-blue-900 mt-1 leading-relaxed">
                JavaScript/TypeScript arrays are implemented as <strong>contiguous memory blocks</strong> for numerical data. 
                This allows <strong>O(1) time complexity</strong> for accessing any index, which is vital 
                for Quick Sort's pivot partitioning and Merge Sort's sub-array indexing.
              </p>
            </div>

            <div className="p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-xs font-black text-purple-800 uppercase">Memory Usage</p>
              <p className="text-[11px] text-purple-900 mt-1 leading-relaxed">
                While Quick Sort operates largely in-place, <strong>Merge Sort</strong> requires 
                <strong>O(n) auxiliary space</strong>. In TypeScript, this involves creating new 
                array objects during each split/merge, increasing Garbage Collection (GC) overhead.
              </p>
            </div>

            <div className="p-3 bg-green-50 rounded-lg border-l-4 border-green-500">
              <p className="text-xs font-black text-green-800 uppercase">Cache Locality & Runtime</p>
              <p className="text-[11px] text-green-900 mt-1 leading-relaxed">
                The <strong>i5-13420H</strong> CPU benefits from <strong>Spatial Locality</strong>. 
                Because elements are adjacent in memory, the CPU pre-fetches blocks into the L1/L2 cache, 
                minimizing "cache misses" and resulting in faster observed runtimes than pointer-based 
                structures like Linked Lists.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataStructureAnalysis;