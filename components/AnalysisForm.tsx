
import React from 'react';
import { AnalysisType } from '../types';

interface AnalysisFormProps {
  analysisType: AnalysisType;
  onAnalysisTypeChange: (type: AnalysisType) => void;
  inputValue: string;
  onInputChange: (value: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

const TabButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full py-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800 rounded-t-lg ${
      isActive
        ? 'bg-slate-700/80 text-cyan-300 border-b-2 border-cyan-400'
        : 'bg-transparent text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
    }`}
  >
    {label}
  </button>
);

export const AnalysisForm: React.FC<AnalysisFormProps> = ({
  analysisType,
  onAnalysisTypeChange,
  inputValue,
  onInputChange,
  onAnalyze,
  isLoading,
}) => {
  const isReview = analysisType === AnalysisType.Review;

  return (
    <div className="p-4 sm:p-6">
      <div className="flex border-b border-slate-700">
        <TabButton
          label="Review Analysis"
          isActive={isReview}
          onClick={() => onAnalysisTypeChange(AnalysisType.Review)}
        />
        <TabButton
          label="Promo Link Analysis"
          isActive={!isReview}
          onClick={() => onAnalysisTypeChange(AnalysisType.Promo)}
        />
      </div>
      <div className="mt-6">
        <textarea
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={
            isReview
              ? 'Paste the product review here...'
              : 'Paste the promotion link or coupon details here...'
          }
          className="w-full h-40 p-3 bg-slate-900 border border-slate-600 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500 text-slate-200 placeholder-slate-500 transition-shadow"
          disabled={isLoading}
        />
        <button
          onClick={onAnalyze}
          disabled={isLoading || !inputValue.trim()}
          className="w-full mt-4 py-3 px-4 font-bold text-white bg-cyan-600 rounded-md hover:bg-cyan-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 shadow-lg shadow-cyan-900/50"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Analyzing...
            </>
          ) : (
            'Analyze Now'
          )}
        </button>
      </div>
    </div>
  );
};
