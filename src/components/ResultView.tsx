import React, { useState } from 'react';
import { AnalysisResult, SkillItem } from '../types';
import { CoverLetterModal } from './CoverLetterModal';
import { BulletRewriterModal } from './BulletRewriterModal';
import { InterviewPrepModal } from './InterviewPrepModal';
import { SalaryInsightsModal } from './SalaryInsightsModal';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip as RechartsTooltip,
} from 'recharts';
import {
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Download,
  Sparkles,
  Zap,
  Target,
  FileText,
  Lightbulb,
  Check,
  Copy,
  TrendingUp,
  Award,
  Mail,
  Search,
  Filter,
  BarChart3,
  Layers,
  ShieldAlert,
  SlidersHorizontal,
  CheckCircle,
  HelpCircle,
  DollarSign,
  MessageSquare
} from 'lucide-react';

interface ResultViewProps {
  result: AnalysisResult;
  onBackToDashboard: () => void;
  onAnalyzeAnother: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  onBackToDashboard,
  onAnalyzeAnother,
}) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'matrix' | 'bullets' | 'suggestions'>('overview');
  const [isCoverLetterOpen, setIsCoverLetterOpen] = useState(false);
  const [isBulletRewriterOpen, setIsBulletRewriterOpen] = useState(false);
  const [isInterviewPrepOpen, setIsInterviewPrepOpen] = useState(false);
  const [isSalaryOpen, setIsSalaryOpen] = useState(false);
  const [selectedBulletForRewrite, setSelectedBulletForRewrite] = useState('');

  // Search & Filter state for Keyword Overlap Matrix
  const [searchQuery, setSearchQuery] = useState('');
  const [matrixFilter, setMatrixFilter] = useState<'all' | 'matched' | 'missing' | 'high-priority'>('all');

  const getScoreColor = (score: number) => {
    if (score >= 80) return { text: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200', ring: 'ring-emerald-500' };
    if (score >= 60) return { text: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', ring: 'ring-amber-500' };
    return { text: 'text-red-600', bg: 'bg-red-50 border-red-200', ring: 'ring-red-500' };
  };

  const scoreTheme = getScoreColor(result.atsScore);

  const handleCopySuggestion = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleOpenRewriter = (bulletText?: string) => {
    setSelectedBulletForRewrite(bulletText || '');
    setIsBulletRewriterOpen(true);
  };

  // Recharts Radar Data Preparation
  const radarData = [
    { subject: 'Hard Skills', score: result.breakdown.hardSkillsScore, fullMark: 100 },
    { subject: 'Soft Skills', score: result.breakdown.softSkillsScore, fullMark: 100 },
    { subject: 'Relevance', score: result.breakdown.experienceRelevance, fullMark: 100 },
    { subject: 'Formatting', score: result.breakdown.formattingScore, fullMark: 100 },
    { subject: 'Keyword Density', score: result.breakdown.keywordDensity || 75, fullMark: 100 },
  ];

  // Combined Matrix Items for Search & Filtering
  const allMatrixSkills = [
    ...result.matchedSkills.map(s => ({ ...s, status: 'matched' as const })),
    ...result.missingSkills.map(s => ({ ...s, status: 'missing' as const }))
  ];

  const filteredSkills = allMatrixSkills.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (matrixFilter === 'matched') return item.status === 'matched';
    if (matrixFilter === 'missing') return item.status === 'missing';
    if (matrixFilter === 'high-priority') return item.status === 'missing' && item.importance === 'high';
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4 print:p-0">
      
      {/* Top Header & Actions Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
        <button
          onClick={onBackToDashboard}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <button
            onClick={() => setIsInterviewPrepOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 px-4 py-2 rounded-xl shadow-sm transition-all"
          >
            <HelpCircle className="w-4 h-4" /> Interview Prep
          </button>

          <button
            onClick={() => setIsSalaryOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-xl shadow-sm transition-all"
          >
            <DollarSign className="w-4 h-4" /> Salary Benchmarks
          </button>

          <button
            onClick={() => setIsCoverLetterOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-xl shadow-sm transition-all"
          >
            <Mail className="w-4 h-4" /> Cover Letter
          </button>

          <button
            onClick={() => handleOpenRewriter()}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 bg-amber-100 hover:bg-amber-200 border border-amber-300 px-4 py-2 rounded-xl shadow-sm transition-all"
          >
            <Zap className="w-4 h-4 text-amber-700" /> Bullet Rewriter
          </button>

          <button
            onClick={handlePrintReport}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-sm hover:bg-slate-50 transition-colors"
          >
            <Download className="w-4 h-4 text-blue-600" /> Export PDF
          </button>

          <button
            onClick={onAnalyzeAnother}
            className="inline-flex items-center justify-center gap-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-xl shadow-md transition-colors"
          >
            <Sparkles className="w-4 h-4" /> Analyze Another
          </button>
        </div>
      </div>

      {/* Main Score Hero Header Card */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 text-slate-100 shadow-2xl relative overflow-hidden">
        
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          
          {/* Circular ATS Gauge */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Outer SVG Gauge Circle */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-slate-800"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="60"
                  stroke="currentColor"
                  strokeWidth="12"
                  strokeDasharray={376.8}
                  strokeDashoffset={376.8 - (376.8 * result.atsScore) / 100}
                  strokeLinecap="round"
                  className={
                    result.atsScore >= 80
                      ? 'text-emerald-500'
                      : result.atsScore >= 60
                      ? 'text-amber-500'
                      : 'text-red-500'
                  }
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black text-white">{result.atsScore}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">ATS SCORE</span>
              </div>
            </div>

            <div className="mt-3">
              <span className={`inline-flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full border ${scoreTheme.bg} ${scoreTheme.text}`}>
                {result.atsScore >= 80 ? 'Excellent Match' : result.atsScore >= 60 ? 'Moderate Match' : 'Action Required'}
              </span>
            </div>
          </div>

          {/* Job & Resume Info Summary */}
          <div className="flex-1 space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
              <Target className="w-3.5 h-3.5" /> Target Position Match Analysis
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {result.jobTitle}
            </h1>
            <p className="text-xs text-slate-400 flex items-center justify-center md:justify-start gap-2">
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>Resume File: <strong className="text-slate-200">{result.resumeName}</strong></span>
              <span>•</span>
              <span>Scanned on {new Date(result.createdAt).toLocaleDateString()}</span>
            </p>

            <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start text-xs">
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700">
                Matched Skills: <strong className="text-emerald-400">{result.matchedSkills.length}</strong>
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700">
                Keyword Gaps: <strong className="text-red-400">{result.missingSkills.length}</strong>
              </span>
              <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700">
                AI Bullet Enhancements: <strong className="text-amber-400">{result.improvedBulletPoints.length}</strong>
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Navigation */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm text-xs font-bold overflow-x-auto print:hidden">
        <button
          onClick={() => setActiveTab('overview')}
          className={`flex-1 py-2.5 px-4 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'overview' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BarChart3 className="w-4 h-4" /> Multi-Category Radar & Score
        </button>
        <button
          onClick={() => setActiveTab('matrix')}
          className={`flex-1 py-2.5 px-4 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'matrix' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4" /> Keyword Overlap Matrix ({result.matchedSkills.length} Matched / {result.missingSkills.length} Missing)
        </button>
        <button
          onClick={() => setActiveTab('bullets')}
          className={`flex-1 py-2.5 px-4 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'bullets' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Zap className="w-4 h-4" /> Bullet Point Rewriter ({result.improvedBulletPoints.length})
        </button>
        <button
          onClick={() => setActiveTab('suggestions')}
          className={`flex-1 py-2.5 px-4 rounded-xl transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
            activeTab === 'suggestions' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Lightbulb className="w-4 h-4" /> Recommendations ({result.suggestions.length})
        </button>
      </div>

      {/* TAB 1: RADAR CHART & CATEGORY BREAKDOWN */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Recharts Radar Chart Card */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" /> ATS Competency Radar Chart
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Visual metric overview across Hard Skills, Soft Skills, Relevance, Formatting, and Density.
                </p>
              </div>

              <div className="w-full h-64 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 600 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 9 }} />
                    <Radar name="Candidate Score" dataKey="score" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.45} />
                    <RechartsTooltip formatter={(val: number) => [`${val}%`, 'Score']} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-[11px] text-slate-600 mt-2 text-center">
                Score balance across technical and formatting dimensions.
              </div>
            </div>

            {/* Category Breakdown Linear Meters */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" /> Multi-Category Detailed Breakdown
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Detailed ATS scoring metric parameters and individual category ratios.
                </p>
              </div>

              <div className="space-y-4">
                
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Hard Skills & Technical Keywords</span>
                    <span className="font-bold text-blue-600">{result.breakdown.hardSkillsScore}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full transition-all" style={{ width: `${result.breakdown.hardSkillsScore}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Soft Skills & Interpersonal Competency</span>
                    <span className="font-bold text-indigo-600">{result.breakdown.softSkillsScore}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 rounded-full transition-all" style={{ width: `${result.breakdown.softSkillsScore}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Experience Relevance & Role Alignment</span>
                    <span className="font-bold text-emerald-600">{result.breakdown.experienceRelevance}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full transition-all" style={{ width: `${result.breakdown.experienceRelevance}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>ATS Formatting & Resume Layout Parsability</span>
                    <span className="font-bold text-amber-600">{result.breakdown.formattingScore}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full transition-all" style={{ width: `${result.breakdown.formattingScore}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span>Keyword Overlap Density Ratio</span>
                    <span className="font-bold text-purple-600">{result.breakdown.keywordDensity || 78}%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-600 rounded-full transition-all" style={{ width: `${result.breakdown.keywordDensity || 78}%` }} />
                  </div>
                </div>

              </div>

              {/* Standout Strengths Box */}
              <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-xl space-y-2 mt-4">
                <h4 className="font-bold text-emerald-900 text-xs flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-emerald-600" /> Candidate Standout Strengths
                </h4>
                <ul className="space-y-1 text-xs text-emerald-800">
                  {result.strengths.map((str, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB 2: KEYWORD OVERLAP MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-6">
          
          {/* Filter & Search Header Controls */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
              <button
                onClick={() => setMatrixFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  matrixFilter === 'all' ? 'bg-slate-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Skills ({allMatrixSkills.length})
              </button>
              <button
                onClick={() => setMatrixFilter('matched')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  matrixFilter === 'matched' ? 'bg-emerald-600 text-white shadow-sm' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Matched ({result.matchedSkills.length})
              </button>
              <button
                onClick={() => setMatrixFilter('missing')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  matrixFilter === 'missing' ? 'bg-red-600 text-white shadow-sm' : 'bg-red-50 text-red-700 hover:bg-red-100'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" /> Missing Gaps ({result.missingSkills.length})
              </button>
              <button
                onClick={() => setMatrixFilter('high-priority')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  matrixFilter === 'high-priority' ? 'bg-amber-600 text-white shadow-sm' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5" /> High Priority Only
              </button>
            </div>

            {/* Search Input Box */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills or categories..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

          </div>

          {/* Matrix Grid Cards */}
          {filteredSkills.length === 0 ? (
            <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-2">
              <p className="text-sm font-semibold text-slate-600">No skills matching your search criteria.</p>
              <button
                onClick={() => { setSearchQuery(''); setMatrixFilter('all'); }}
                className="text-xs font-bold text-blue-600 hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSkills.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
                    item.status === 'matched'
                      ? 'bg-white border-emerald-200 hover:border-emerald-300 shadow-sm'
                      : 'bg-white border-red-200 hover:border-red-300 shadow-sm'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {item.category || 'General Skill'}
                      </span>
                      {item.status === 'matched' ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800">
                          <Check className="w-3 h-3" /> MATCHED
                        </span>
                      ) : (
                        <span className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase ${
                          item.importance === 'high'
                            ? 'bg-red-100 text-red-800'
                            : item.importance === 'medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          <AlertTriangle className="w-3 h-3" /> {item.importance || 'High'} GAP
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-slate-900">
                      {item.name}
                    </h4>
                  </div>

                  {/* Frequency & Priority Badges */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    {item.status === 'matched' ? (
                      <div className="flex items-center gap-1 text-slate-600">
                        <span className="text-[11px] font-medium">Frequency in Resume:</span>
                        <strong className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 font-bold">
                          {item.frequency || 1}x
                        </strong>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-slate-600">
                        <span className="text-[11px] font-medium">Recommendation:</span>
                        <span className="text-[11px] font-semibold text-red-700">
                          Add to Skills section
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      )}

      {/* TAB 3: BULLET POINT ENHANCER */}
      {activeTab === 'bullets' && (
        <div className="space-y-4">
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-900 text-xs font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>AI Bullet Optimizer converts weak resume descriptions into metrics-backed achievements.</span>
          </div>

          {result.improvedBulletPoints.map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Original Bullet Point</span>
                <p className="text-xs text-slate-600 line-through mt-0.5">{item.original}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" /> AI Rewritten Optimization
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenRewriter(item.original)}
                      className="text-xs font-semibold text-amber-800 hover:underline flex items-center gap-1"
                    >
                      <Zap className="w-3 h-3 text-amber-600" /> Variations
                    </button>
                    <button
                      onClick={() => handleCopySuggestion(item.suggestion, idx)}
                      className="text-xs font-semibold text-emerald-700 hover:underline flex items-center gap-1"
                    >
                      {copiedIndex === idx ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedIndex === idx ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
                <p className="text-xs font-semibold text-emerald-950">{item.suggestion}</p>
              </div>

              <div className="text-[11px] text-slate-500 italic">
                <strong>Why this works:</strong> {item.reason}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: SUGGESTIONS */}
      {activeTab === 'suggestions' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-500" /> Tailored Optimization Steps
          </h3>

          <div className="space-y-3">
            {result.suggestions.map((sug, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center shrink-0 text-xs">
                  {idx + 1}
                </div>
                <p className="pt-0.5 leading-relaxed">{sug}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cover Letter Generator Modal */}
      <CoverLetterModal
        isOpen={isCoverLetterOpen}
        onClose={() => setIsCoverLetterOpen(false)}
        resumeText={result.resumeText}
        jobTitle={result.jobTitle}
        jobDescription={result.jobDescription}
      />

      {/* Bullet Point Rewriter Sandbox Modal */}
      <BulletRewriterModal
        isOpen={isBulletRewriterOpen}
        onClose={() => setIsBulletRewriterOpen(false)}
        initialBullet={selectedBulletForRewrite}
      />

      {/* AI Tailored Interview Prep Modal */}
      <InterviewPrepModal
        isOpen={isInterviewPrepOpen}
        onClose={() => setIsInterviewPrepOpen(false)}
        resumeText={result.resumeText}
        jobTitle={result.jobTitle}
        jobDescription={result.jobDescription}
      />

      {/* Salary & Compensation Insights Modal */}
      <SalaryInsightsModal
        isOpen={isSalaryOpen}
        onClose={() => setIsSalaryOpen(false)}
        jobTitle={result.jobTitle}
        atsScore={result.atsScore}
      />

    </div>
  );
};

