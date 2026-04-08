import React from 'react';

const SystemMetadata: React.FC = () => {
  const isDevelopment = import.meta.env.DEV;

  return (
    <div className="bg-slate-900 text-slate-300 p-4 rounded-lg shadow-inner border border-slate-700 mb-6">
      <div className="flex justify-between items-center border-b border-slate-700 pb-2 mb-3">
        <h4 className="text-xs font-bold uppercase tracking-widest text-indigo-400">
          Execution Environment Metadata
        </h4>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
          isDevelopment ? 'bg-yellow-900/50 text-yellow-400' : 'bg-green-900/50 text-green-400'
        }`}>
          {isDevelopment ? 'DEVELOPMENT (LOCAL)' : 'PRODUCTION (DEPLOYED)'}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px] font-mono">
        <div>
          <p className="text-slate-500 uppercase text-[9px]">Host System</p>
          <p>{isDevelopment ? 'Intel i5-13420H' : 'Shared Cloud CPU'}</p>
        </div>
        <div>
          <p className="text-slate-500 uppercase text-[9px]">Runtime Engine</p>
          <p>V8 / TypeScript</p>
        </div>
        <div>
          <p className="text-slate-500 uppercase text-[9px]">Memory Availability</p>
          <p>{isDevelopment ? '16GB Physical' : 'Dynamic Allocation'}</p>
        </div>
        <div>
          <p className="text-slate-500 uppercase text-[9px]">Clock Precision</p>
          <p>performance.now()</p>
        </div>
      </div>

      {!isDevelopment && (
        <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] italic text-slate-500">
          Note: Absolute runtimes in production may be influenced by network latency and 
          shared resource scheduling, though asymptotic slopes (a) remain hardware-independent.
        </div>
      )}
    </div>
  );
};

export default SystemMetadata;