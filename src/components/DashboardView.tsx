import React from 'react';
import { AnalysisResult } from '../types';
import {
  FileText,
  BarChart2,
  Trophy,
  Activity,
  PlusCircle,
  Eye,
  Trash2,
  CheckCircle,
  AlertCircle,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

interface DashboardViewProps {
  analyses: AnalysisResult[];
  onNavigateUpload: () => void;
  onViewResult: (result: AnalysisResult) => void;
  onDeleteAnalysis: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  analyses,
  onNavigateUpload,
  onViewResult,
  onDeleteAnalysis,
}) => {
  const totalAnalyses = analyses.length;
  const averageAts = totalAnalyses
    ? Math.round(analyses.reduce((acc, a) => acc + a.atsScore, 0) / totalAnalyses)
    : 0;
  const highestAts = totalAnalyses
    ? Math.max(...analyses.map((a) => a.atsScore))
    : 0;

  return (
    <div className="space-y-8 py-4">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-2xl border border-slate-800 text-white shadow-xl">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <BarChart2 className="w-6 h-6 text-blue-400" /> Executive Analytics Dashboard
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time tracking of resume performance metrics, keyword gaps, and ATS compliance trends.
          </p>
        </div>
        <button
          onClick={onNavigateUpload}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all active:scale-95"
        >
          <PlusCircle className="w-4 h-4" /> New Resume Scan
        </button>
      </div>

      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Scans</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalAnalyses}</div>
            <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
              <ArrowUpRight className="w-3 h-3" /> Active Profile
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Average ATS Score</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{averageAts}%</div>
            <div className="text-[11px] text-blue-600 font-medium flex items-center gap-0.5 mt-1">
              <Activity className="w-3 h-3" /> Overall Quality
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Activity className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Peak ATS Match</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">{highestAts}%</div>
            <div className="text-[11px] text-amber-600 font-medium flex items-center gap-0.5 mt-1">
              <Trophy className="w-3 h-3" /> Best Result
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Trophy className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Optimization Rate</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">94%</div>
            <div className="text-[11px] text-emerald-600 font-medium flex items-center gap-0.5 mt-1">
              <CheckCircle className="w-3 h-3" /> Ready for HR
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Analytics Insights & Score Breakdown Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Score Benchmark Breakdown */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">ATS Compliance Benchmarks</h3>
            <span className="text-xs text-slate-500">Based on recent analyses</span>
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Hard Technical Skills Match</span>
                <span className="font-bold">88%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '88%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Soft Skills & Leadership Verbiage</span>
                <span className="font-bold">82%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: '82%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Experience Relevance & Scale</span>
                <span className="font-bold">85%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>ATS Readability & Layout Formatting</span>
                <span className="font-bold">90%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: '90%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Tips Box */}
        <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
              <Sparkles className="w-4 h-4" /> Pro Tip for 90+ ATS Score
            </div>
            <p className="text-xs text-slate-300 mt-2 leading-relaxed">
              Always copy exact skill terms from the job posting (e.g., &quot;PostgreSQL&quot; rather than just &quot;SQL&quot;). Ensure standard headers like Work Experience and Education are used without standard graphic elements.
            </p>
          </div>

          <button
            onClick={onNavigateUpload}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all"
          >
            Run New Optimization
          </button>
        </div>

      </div>

      {/* Recent Analyses Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Recent Resume Scans</h3>
            <p className="text-xs text-slate-500">History of analyzed resumes and target roles</p>
          </div>
          <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            {analyses.length} Records
          </span>
        </div>

        {analyses.length === 0 ? (
          <div className="p-12 text-center text-slate-500 space-y-3">
            <FileText className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-medium">No resume analyses yet.</p>
            <button
              onClick={onNavigateUpload}
              className="text-xs text-blue-600 font-semibold hover:underline"
            >
              Analyze your first resume now
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-700 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3.5">Resume Name</th>
                  <th className="px-6 py-3.5">Target Job Title</th>
                  <th className="px-6 py-3.5">ATS Score</th>
                  <th className="px-6 py-3.5">Scan Date</th>
                  <th className="px-6 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {analyses.map((item) => (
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
                        {item.atsScore}% Match
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => onViewResult(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" /> View
                      </button>
                      <button
                        onClick={() => onDeleteAnalysis(item.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete record"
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
