import React, { useState, useEffect } from 'react';
import {
  X,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Lightbulb,
  Loader2,
  RefreshCw,
  BookOpen
} from 'lucide-react';

interface QuestionItem {
  id: string;
  category: string;
  question: string;
  idealAnswer: string;
  keyTips: string;
}

interface InterviewPrepModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeText: string;
  jobTitle: string;
  jobDescription: string;
}

export const InterviewPrepModal: React.FC<InterviewPrepModalProps> = ({
  isOpen,
  onClose,
  resumeText,
  jobTitle,
  jobDescription
}) => {
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchPrep = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/interview-prep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobTitle, jobDescription })
      });
      const data = await res.json();
      if (data.success && data.questions) {
        setQuestions(data.questions);
        if (data.questions.length > 0) {
          setExpandedId(data.questions[0].id);
        }
      } else {
        setError(data.error || 'Failed to load interview prep.');
      }
    } catch (e: any) {
      setError('Network error loading interview prep questions.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && questions.length === 0) {
      fetchPrep();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-400" /> AI Tailored Interview Prep Engine
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            Target Role: {jobTitle || 'Software Professional'}
          </h2>
          <p className="text-xs text-slate-400">
            AI-generated technical, behavioral, and architectural questions paired with STAR-method responses.
          </p>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {isLoading ? (
            <div className="py-16 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
              <p className="text-xs font-semibold text-slate-600">
                Generating tailored interview questions & STAR method responses...
              </p>
            </div>
          ) : error ? (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center justify-between">
              <span>{error}</span>
              <button
                onClick={fetchPrep}
                className="inline-flex items-center gap-1 font-bold text-red-800 hover:underline"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Retry
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-600" /> Tailored Questions ({questions.length})
                </span>
                <button
                  onClick={fetchPrep}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate Questions
                </button>
              </div>

              {questions.map((q, idx) => {
                const isExpanded = expandedId === q.id;
                return (
                  <div
                    key={q.id || idx}
                    className="border border-slate-200 rounded-2xl overflow-hidden transition-all bg-white shadow-sm"
                  >
                    {/* Accordion Bar Header */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : q.id)}
                      className="w-full text-left p-4 bg-slate-50 hover:bg-slate-100/80 transition-colors flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 uppercase tracking-wider">
                          {q.category || 'Interview Question'}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {idx + 1}. {q.question}
                        </h4>
                      </div>
                      <div className="shrink-0 pt-1 text-slate-400">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </button>

                    {/* Accordion Expanded Content */}
                    {isExpanded && (
                      <div className="p-5 space-y-4 border-t border-slate-200 bg-white">
                        
                        {/* STAR Ideal Answer */}
                        <div className="bg-slate-900 text-slate-100 p-4 rounded-xl space-y-2 text-xs relative">
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                            <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1">
                              <MessageSquare className="w-3.5 h-3.5" /> Recommended STAR Answer
                            </span>
                            <button
                              onClick={() => handleCopy(q.idealAnswer, q.id)}
                              className="text-xs text-slate-300 hover:text-white flex items-center gap-1 font-semibold"
                            >
                              {copiedId === q.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              {copiedId === q.id ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <p className="leading-relaxed whitespace-pre-line text-slate-200">
                            {q.idealAnswer}
                          </p>
                        </div>

                        {/* Recruiter Key Tips */}
                        <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl space-y-1 text-xs text-amber-900">
                          <div className="font-bold text-amber-950 flex items-center gap-1.5">
                            <Lightbulb className="w-4 h-4 text-amber-600" /> What Recruiters Look For
                          </div>
                          <p className="text-amber-800 text-[11px]">
                            {q.keyTips}
                          </p>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
