import React, { useState } from 'react';
import { AnalysisResult } from '../types';
import {
  History,
  Search,
  Filter,
  Eye,
  Trash2,
  FileText,
  CheckCircle,
  AlertCircle,
  Download
} from 'lucide-react';

interface HistoryViewProps {
  analyses: AnalysisResult[];
  onViewResult: (result: AnalysisResult) => void;
  onDeleteAnalysis: (id: string) => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  analyses,
  onViewResult,
  onDeleteAnalysis,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [scoreFilter, setScoreFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredAnalyses = analyses.filter((a) => {
    const matchesSearch =
      a.resumeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (scoreFilter === 'high') return a.atsScore >= 80;
    if (scoreFilter === 'medium') return a.atsScore >= 60 && a.atsScore < 80;
    if (scoreFilter === 'low') return a.atsScore < 60;

    return true;
  });

  return (
    <div className="space-y-6 py-4">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 text-white shadow-xl">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <History className="w-6 h-6 text-blue-400" /> Resume Scan History
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Access previous ATS analysis reports, inspect keyword matches, or export records.
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300">
          {analyses.length} Total Saved Reports
        </span>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by resume filename or job title..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none bg-white shadow-sm"
          />
        </div>

        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm text-xs font-semibold">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          <button
            onClick={() => setScoreFilter('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              scoreFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-600'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setScoreFilter('high')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              scoreFilter === 'high' ? 'bg-emerald-600 text-white' : 'text-slate-600'
            }`}
          >
            80%+ Match
          </button>
          <button
            onClick={() => setScoreFilter('medium')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              scoreFilter === 'medium' ? 'bg-amber-600 text-white' : 'text-slate-600'
            }`}
          >
            60-79%
          </button>
          <button
            onClick={() => setScoreFilter('low')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              scoreFilter === 'low' ? 'bg-red-600 text-white' : 'text-slate-600'
            }`}
          >
            &lt; 60%
          </button>
        </div>
      </div>

      {/* Results Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredAnalyses.length === 0 ? (
          <div className="p-12 text-center text-slate-500 space-y-2">
            <FileText className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-medium">No matching resume reports found.</p>
            <p className="text-xs text-slate-400">Try adjusting your search terms or filter selection.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-700 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5">Resume File</th>
                  <th className="px-6 py-3.5">Target Job Title</th>
                  <th className="px-6 py-3.5">ATS Score</th>
                  <th className="px-6 py-3.5">Keyword Match</th>
                  <th className="px-6 py-3.5">Scan Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAnalyses.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      {item.resumeName}
                    </td>
                    <td className="px-6 py-4 text-slate-700">{item.jobTitle}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                          item.atsScore >= 80
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.atsScore >= 60
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {item.atsScore >= 80 ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        {item.atsScore}% Score
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">
                      <span className="text-emerald-600 font-bold">{item.matchedSkills.length} matched</span> /{' '}
                      <span className="text-red-500">{item.missingSkills.length} missing</span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => onViewResult(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Report
                      </button>
                      <button
                        onClick={() => onDeleteAnalysis(item.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete analysis"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
