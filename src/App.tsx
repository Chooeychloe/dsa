import { useState, useEffect } from "react";
import { quickSort, mergeSort } from "./utils/algorithm";
import { useSortingTests } from "./hooks/useSortingTests";
import type { InputType } from "./hooks/useSortingTests";

import AlgorithmCard from "./components/AlgorithmCard";
import ChartLogLog from "./components/ChartLogLog";
import ChartNormalization from "./components/ChartNormalization";
import DataTable from "./components/DataTable";
import VerdictCard from "./components/VerdictCard";
import DataStructureAnalysis from "./components/DataStructureAnalysis";
import SystemMetadata from "./components/SystemMetadata";
import NormalizationAnalysis from "./components/NormalizationAnalysis";

const App = () => {
  const qs = useSortingTests(quickSort);
  const ms = useSortingTests(mergeSort);
  const [currentType, setCurrentType] = useState<InputType>("Random");
  const isDev = import.meta.env.DEV;

  const studyConfig = {
    trials: isDev ? 10 : 5, 
    protocol: isDev ? "High-Precision Local" : "Standard Empirical",
  };
  useEffect(() => {
    if (typeof (qs as any).setResults === "function") {
      (qs as any).setResults([]);
      (ms as any).setResults([]);
    }
  }, [currentType]);

  const handleStartAnalysis = () => {
    qs.runExperiment(currentType);
    ms.runExperiment(currentType);
  };

  const isProcessing = qs.isTesting || ms.isTesting;
  const hasResults = qs.results.length > 0 && ms.results.length > 0;

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans transition-colors duration-500">
      <header className="mb-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-black text-gray-800 tracking-tight">
             Belgica's Sorting Empirical Analysis
            </h1>
            <p className="text-gray-600 font-medium">
              Validation of Asymptotic Behavior
            </p>
          </div>
          <SystemMetadata />
        </div>
      </header>

      <div className="mb-8 space-y-6">
        <DataStructureAnalysis />

        <AlgorithmCard
          algorithmA="Quick Sort"
          algorithmB="Merge Sort"
          trials={studyConfig.trials}
        />
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold text-gray-700 uppercase tracking-widest">
              Select Input Distribution
            </h4>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            {(["Random", "Sorted", "Reverse-Sorted"] as InputType[]).map(
              (type) => (
                <button
                  key={type}
                  disabled={isProcessing}
                  onClick={() => setCurrentType(type)}
                  className={`px-6 py-2 rounded-md text-sm font-bold transition-all transform active:scale-95 ${
                    currentType === type
                      ? "bg-indigo-600 text-white shadow-lg ring-2 ring-indigo-300"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50"
                  }`}
                >
                  {type}
                </button>
              ),
            )}
          </div>

          <button
            onClick={handleStartAnalysis}
            disabled={isProcessing}
            className={`w-full py-4 rounded-lg font-black shadow-lg transition-all ${
              isProcessing
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white hover:shadow-green-200"
            }`}
          >
            {isProcessing
              ? "Executing 10 Trials per Size..."
              : `Run Analysis on ${currentType} Input`}
          </button>
        </div>
      </div>

      {isProcessing ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <p className="text-indigo-600 font-bold animate-pulse">
            Computing O-Notation Slopes...
          </p>
        </div>
      ) : (
        hasResults && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Inside the results conditional block in App.tsx */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <NormalizationAnalysis
                data={qs.results}
                algorithmName="Quick Sort"
              />
              <NormalizationAnalysis
                data={ms.results}
                algorithmName="Merge Sort"
              />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartLogLog data={qs.results} algorithmName="Quick Sort" />
              <ChartLogLog data={ms.results} algorithmName="Merge Sort" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold mb-4 text-gray-700 border-b pb-2">
                  Quick Sort Normalization
                </h3>
                <ChartNormalization data={qs.results} />
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold mb-4 text-gray-700 border-b pb-2">
                  Merge Sort Normalization
                </h3>
                <ChartNormalization data={ms.results} />
              </div>
            </div>

            <div className="space-y-6">
              <DataTable
                data={qs.results}
                title={`Algorithm A: Quick Sort (${currentType} Distribution)`}
              />
              <DataTable
                data={ms.results}
                title={`Algorithm B: Merge Sort (${currentType} Distribution)`}
              />
            </div>

            <VerdictCard dataA={qs.results} dataB={ms.results} />
          </div>
        )
      )}
    </div>
  );
};

export default App;
