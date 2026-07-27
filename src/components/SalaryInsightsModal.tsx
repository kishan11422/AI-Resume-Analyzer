import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  DollarSign,
  TrendingUp,
  Award,
  Lightbulb,
  Loader2,
  RefreshCw,
  BarChart2,
  CheckCircle2
} from 'lucide-react';

interface SalaryInsightsData {
  estimatedRange: {
    min: string;
    median: string;
    max: string;
    currency: string;
  };
  experienceLevel: string;
  marketDemand: string;
  topValuedSkills: string[];
  negotiationTips: string[];
}

interface SalaryInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  atsScore: number;
}

export const SalaryInsightsModal: React.FC<SalaryInsightsModalProps> = ({
  isOpen,
  onClose,
  jobTitle,
  atsScore
}) => {
  const [data, setData] = useState<SalaryInsightsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInsights = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/salary-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobTitle, atsScore })
      });
      const result = await res.json();
      if (result.success && result.insights) {
        setData(result.insights);
      } else {
        setError(result.error || 'Failed to load compensation data.');
      }
    } catch (e) {
      setError('Network error fetching salary insights.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && !data) {
      fetchInsights();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <DollarSign className="w-4 h-4 text-emerald-400" /> Market Compensation & Benchmark Insights
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {jobTitle || 'Target Tech Position'}
          </h2>
          <p className="text-xs text-slate-400">
            Real-time salary range estimate based on current market demand and your ATS match score ({atsScore}%).
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {isLoading ? (
            <div className="py-16 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-600">
                Analyzing compensation benchmarks and negotiation strategies...
              </p>
            </div>
          ) : error ? (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
              <span>{error}</span>
              <button
                onClick={fetchInsights}
                className="inline-flex items-center gap-1 font-bold text-red-800 hover:underline"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retry
              </button>
            </div>
          ) : data ? (
            <div className="space-y-6">
              
              {/* Salary Range Visual Cards */}
              <div className="bg-emerald-50/60 border border-emerald-200 p-6 rounded-2xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 uppercase tracking-wider">
                    <TrendingUp className="w-4 h-4 text-emerald-600" /> Annual Base Salary Estimate
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-emerald-200 text-emerald-900">
                    {data.experienceLevel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Min Benchmark</span>
                    <p className="text-sm sm:text-base font-extrabold text-slate-800">{data.estimatedRange.min}</p>
                  </div>
                  <div className="bg-emerald-600 text-white p-3 rounded-xl shadow-md space-y-1 transform scale-105">
                    <span className="text-[10px] font-bold text-emerald-100 uppercase">Median Target</span>
                    <p className="text-base sm:text-lg font-black">{data.estimatedRange.median}</p>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-emerald-100 shadow-sm space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Max Capability</span>
                    <p className="text-sm sm:text-base font-extrabold text-slate-800">{data.estimatedRange.max}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-950 font-semibold pt-1">
                  <span>Market Demand Rating:</span>
                  <strong className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    {data.marketDemand}
                  </strong>
                </div>
              </div>

              {/* High Value Skills */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-indigo-600" /> Skills Driving Top Pay in this Role
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.topValuedSkills.map((s, idx) => (
                    <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-800 border border-indigo-200 rounded-xl text-xs font-semibold">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Negotiation Advice */}
              <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl space-y-3">
                <h4 className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-400" /> Strategic Negotiation Tactics
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {data.negotiationTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : null}

        </div>

      </div>
    </div>
  );
};
