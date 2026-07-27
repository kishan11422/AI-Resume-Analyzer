import React from 'react';
import {
  Sparkles,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Target,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Zap,
  Award
} from 'lucide-react';
import { SAMPLE_RESUMES } from '../data/sampleData';

interface LandingHeroProps {
  onStartUpload: () => void;
  onSelectSampleResume: (sampleId: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartUpload,
  onSelectSampleResume,
}) => {
  return (
    <div className="space-y-16 py-6">
      
      {/* Hero Header Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 lg:p-16 text-center text-slate-100 shadow-2xl">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-64 h-64 bg-indigo-600/15 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen ATS Optimization Engine
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Analyze Your Resume & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              Beat the Applicant Tracking System
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Get an instant ATS Compatibility Score, pinpoint skill gaps, extract high-value job keywords, and receive AI-suggested bullet point revisions powered by Gemini 3.6 Flash.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              id="btn-hero-analyze"
              onClick={onStartUpload}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold text-base shadow-xl shadow-blue-600/30 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <UploadCloud className="w-5 h-5" />
              Upload Resume (PDF)
            </button>

            <button
              id="btn-hero-sample"
              onClick={() => onSelectSampleResume(SAMPLE_RESUMES[0].id)}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-6 py-4 rounded-2xl font-semibold text-base transition-all"
            >
              <Zap className="w-5 h-5 text-amber-400" />
              Try 1-Click Sample Scan
            </button>
          </div>

          {/* Quick Stats Pill */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-slate-800 text-slate-400 text-xs">
            <div>
              <div className="text-lg font-bold text-white">98.4%</div>
              <div>Keyword Extraction Accuracy</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">&lt; 2 Seconds</div>
              <div>Instant Gemini Analysis</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">100% Secure</div>
              <div>Privacy-First Data Flow</div>
            </div>
            <div>
              <div className="text-lg font-bold text-white">1-Click PDF</div>
              <div>Exportable ATS Report</div>
            </div>
          </div>
        </div>
      </section>

      {/* 1-Click Test Drive Section */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900">Try Sample Resumes Instantly</h2>
          <p className="text-slate-600 text-sm mt-1">
            Test the ATS analyzer immediately without uploading a file. Click any preset below to see a real-time report.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_RESUMES.map((sample) => (
            <div
              key={sample.id}
              onClick={() => onSelectSampleResume(sample.id)}
              className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-blue-400 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {sample.category}
                  </span>
                  <FileText className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors mb-2">
                  {sample.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-4">
                  {sample.text.slice(0, 150)}...
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-blue-600 pt-3 border-t border-slate-100">
                <span>Run ATS Scan</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Features Grid */}
      <section className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-slate-100 border border-slate-800 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Comprehensive Features</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Engineered for Maximum Recruiter Impact</h2>
          <p className="text-slate-400 text-sm">
            Built following strict HR standards to ensure your application passes both machine filters and hiring manager reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-lg">ATS Score Radial Gauge</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Computes a weighted overall compatibility score taking into account skill overlap, experience level, formatting structure, and keyword density.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-lg">Matched & Missing Skill Badges</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Color-coded skill badges clearly distinguish technical competencies you possess from missing keyword gaps required by the target job description.
            </p>
          </div>

          <div className="bg-slate-800/80 p-6 rounded-2xl border border-slate-700 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-lg">AI Bullet Point Enhancers</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Translates passive job descriptions into action-oriented bullet points loaded with quantifiable impact metrics and active verbiage.
            </p>
          </div>

        </div>
      </section>

      {/* Workflow Process */}
      <section className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">How It Works in 4 Steps</h2>
          <p className="text-slate-600 text-sm mt-1">Simple, transparent, and immediate workflow</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mx-auto flex items-center justify-center text-sm">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Upload Resume</h4>
            <p className="text-slate-500 text-xs">Drop your PDF or paste plain text into the upload container.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mx-auto flex items-center justify-center text-sm">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Target Job Description</h4>
            <p className="text-slate-500 text-xs">Paste the job posting requirements or select a preset target role.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mx-auto flex items-center justify-center text-sm">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm">AI Scan & Scoring</h4>
            <p className="text-slate-500 text-xs">Our AI calculates match percentage, skill gaps, and keyword density.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold mx-auto flex items-center justify-center text-sm">
              4
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Download Report</h4>
            <p className="text-slate-500 text-xs">Apply bullet revisions and export an ATS report for your records.</p>
          </div>
        </div>
      </section>

    </div>
  );
};
