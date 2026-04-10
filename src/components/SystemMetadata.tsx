import React, { useState, useEffect } from "react";

const SystemMetadata: React.FC = () => {
  const [precision, setPrecision] = useState<string>("Calculating...");
  const isDevelopment = import.meta.env.DEV;

  useEffect(() => {
    const handle = requestAnimationFrame(() => {
      const checkPrecision = () => {
        const t1 = performance.now();
        let t2 = performance.now();
        let iterations = 0;

        while (t1 === t2 && iterations < 1000000) {
          t2 = performance.now();
          iterations++;
        }
        return (t2 - t1).toFixed(4);
      };

      setPrecision(checkPrecision());
    });

    return () => cancelAnimationFrame(handle);
  }, []);

  const processor =
    import.meta.env.VITE_PROCESSOR_NAME ||
    (isDevelopment ? "Local Host" : "Cloud Instance");
    
  const platform = navigator.platform; 
  const cores = navigator.hardwareConcurrency; 

  return (
    <div className="bg-slate-900 border border-slate-700 p-4 rounded-lg shadow-inner">
      <div className="flex justify-between items-center mb-3">
        <h4 className="text-[10px] font-bold text-indigo-400 uppercase tracking-tighter">
          System Environment Fingerprint
        </h4>
        <div className="flex gap-2">
          <span className="text-[9px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
            {platform}
          </span>
          <span
            className={`text-[9px] px-2 py-0.5 rounded font-bold ${
              isDevelopment
                ? "bg-amber-900/40 text-amber-400"
                : "bg-emerald-900/40 text-emerald-400"
            }`}
          >
            {isDevelopment ? "NITRO_V_DEV" : "PRODUCTION_V8"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-[11px] font-mono text-slate-300">
        <div className="bg-slate-800/50 p-2 rounded">
          <p className="text-[8px] text-slate-500 uppercase">Processor</p>
          <p className="truncate" title={processor}>{processor}</p>
        </div>
        <div className="bg-slate-800/50 p-2 rounded">
          <p className="text-[8px] text-slate-500 uppercase">Logical Cores</p>
          <p>{cores} Threads</p>
        </div>
        <div className="bg-slate-800/50 p-2 rounded">
          <p className="text-[8px] text-slate-500 uppercase">Time Precision</p>
          <p>±{precision} ms</p>
        </div>
      </div>
    </div>
  );
};

export default SystemMetadata;