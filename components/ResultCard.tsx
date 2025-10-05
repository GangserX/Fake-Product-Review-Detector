
import React from 'react';
import { AnalysisType, type AnalysisResult } from '../types';
import { Gauge } from './Gauge';
import { CheckCircleIcon, ExclamationTriangleIcon, ShieldCheckIcon, SparklesIcon } from './icons/Icons';

interface ResultCardProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
  analysisType: AnalysisType;
}

const WelcomeState: React.FC = () => (
    <div className="text-center p-8 flex flex-col items-center justify-center h-full">
        <SparklesIcon className="w-16 h-16 text-cyan-400 mb-4" />
        <h3 className="text-xl font-bold text-slate-200">Ready for Analysis</h3>
        <p className="text-slate-400 mt-2">Enter a review or promo link above to begin your fraud check.</p>
    </div>
);

const LoadingState: React.FC = () => (
    <div className="text-center p-8 flex flex-col items-center justify-center h-full">
         <svg
            className="animate-spin h-12 w-12 text-cyan-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        <h3 className="text-xl font-bold text-slate-200 mt-4">AI is Thinking...</h3>
        <p className="text-slate-400 mt-2">Analyzing data points to detect fraudulent patterns.</p>
    </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center p-8 flex flex-col items-center justify-center h-full bg-red-900/20 rounded-lg">
        <ExclamationTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
        <h3 className="text-xl font-bold text-red-300">Analysis Failed</h3>
        <p className="text-red-300/80 mt-2">{message}</p>
    </div>
);

export const ResultCard: React.FC<ResultCardProps> = ({ result, isLoading, error }) => {
  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState message={error} />;
  if (!result) return <WelcomeState />;

  const isSuspicious = result.fraudScore > 50;

  return (
    <div className="bg-slate-800/60 rounded-xl shadow-lg border border-slate-700 p-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 flex flex-col items-center justify-center text-center">
                <h3 className="text-lg font-semibold text-slate-300 mb-2">Fraud Score</h3>
                <Gauge value={result.fraudScore} />
                <div className={`mt-4 flex items-center gap-2 px-4 py-2 rounded-full text-lg font-bold ${isSuspicious ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                    {isSuspicious ? <ExclamationTriangleIcon className="w-6 h-6" /> : <ShieldCheckIcon className="w-6 h-6" />}
                    <span>{result.verdict}</span>
                </div>
            </div>
            <div className="md:col-span-2">
                <h3 className="text-lg font-semibold text-slate-300 border-b border-slate-600 pb-2 mb-3">Analysis Breakdown</h3>
                <div className="bg-slate-900/50 p-4 rounded-md mb-4">
                    <p className="text-slate-300 italic">"{result.summary}"</p>
                </div>
                
                <h4 className="font-semibold text-slate-400 mb-2">Key Factors:</h4>
                <ul className="space-y-2">
                    {result.reasons.map((reason, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <div className="mt-1">
                              <CheckCircleIcon className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                            </div>
                            <span className="text-slate-300">{reason}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};
