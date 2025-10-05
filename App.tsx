
import React, { useState, useCallback } from 'react';
import { AnalysisForm } from './components/AnalysisForm';
import { ResultCard } from './components/ResultCard';
import { AnalysisType, type AnalysisResult } from './types';
import { analyzeContent } from './services/geminiService';

const Header: React.FC = () => (
  <header className="text-center p-4 md:p-6">
    <div className="flex items-center justify-center gap-3 mb-2">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-10 h-10 text-cyan-400"
      >
        <path
          fillRule="evenodd"
          d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 0 1 .75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 0 1 9.75 22.5a.75.75 0 0 1-.75-.75v-7.19c0-.868.358-1.68.97-2.286ZM12 15a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 0 1.5H12.75a.75.75 0 0 1-.75-.75Z"
          clipRule="evenodd"
        />
        <path
          d="M3 10.875A6.75 6.75 0 0 1 9.75 4.125a.75.75 0 0 1 1.5 0v1.442a.75.75 0 0 1-.587.729c-.38.082-.743.203-1.085.362a6.002 6.002 0 0 0-5.022 5.617.75.75 0 0 1-1.472.235A6.75 6.75 0 0 1 3 10.875Z"
        />
      </svg>
      <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
        GuardianAI
      </h1>
    </div>
    <p className="text-slate-400 max-w-2xl mx-auto">
      AI-driven fraud detection for e-commerce. Paste a product review or a
      promotion link to analyze for suspicious activity in real-time.
    </p>
  </header>
);

const App: React.FC = () => {
  const [analysisType, setAnalysisType] = useState<AnalysisType>(AnalysisType.Review);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState<string>('');

  const handleAnalyze = useCallback(async () => {
    if (!inputValue.trim()) {
      setError('Input cannot be empty.');
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);
    try {
      const analysisResult = await analyzeContent(inputValue, analysisType);
      setResult(analysisResult);
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Analysis failed. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, analysisType]);

  const handleTypeChange = (type: AnalysisType) => {
    setAnalysisType(type);
    setResult(null);
    setError(null);
    setInputValue('');
  };

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 flex flex-col items-center">
      <main className="w-full max-w-4xl mx-auto">
        <Header />
        <div className="mt-6 md:mt-8 bg-slate-800/50 rounded-xl shadow-2xl shadow-slate-950/50 border border-slate-700 overflow-hidden">
          <AnalysisForm
            analysisType={analysisType}
            onAnalysisTypeChange={handleTypeChange}
            inputValue={inputValue}
            onInputChange={setInputValue}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />
        </div>
        <div className="mt-8">
          <ResultCard
            result={result}
            isLoading={isLoading}
            error={error}
            analysisType={analysisType}
          />
        </div>
      </main>
      <footer className="text-center p-4 mt-auto text-slate-500 text-sm">
        <p>Powered by Gemini API. Designed for illustrative purposes.</p>
      </footer>
    </div>
  );
};

export default App;
