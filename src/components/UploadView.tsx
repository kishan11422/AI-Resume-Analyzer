import React, { useState } from 'react';
import { SAMPLE_RESUMES, SAMPLE_JOB_DESCRIPTIONS } from '../data/sampleData';
import {
  UploadCloud,
  FileText,
  Briefcase,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy
} from 'lucide-react';

interface UploadViewProps {
  onRunAnalysis: (data: {
    resumeText: string;
    jobTitle: string;
    jobDescription: string;
    resumeName: string;
  }) => Promise<void>;
  isAnalyzing: boolean;
}

export const UploadView: React.FC<UploadViewProps> = ({
  onRunAnalysis,
  isAnalyzing
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [resumeName, setResumeName] = useState<string>('');
  const [resumeText, setResumeText] = useState<string>('');
  const [jobTitle, setJobTitle] = useState<string>('');
  const [jobDescription, setJobDescription] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [analysisStep, setAnalysisStep] = useState<string>('Initializing ATS scan...');

  // Drag and Drop State
  const [isDragging, setIsDragging] = useState(false);

  // Handle File Selection
  const handleFileChange = (file: File | null) => {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('File size exceeds maximum 5MB limit.');
      return;
    }

    if (!file.name.match(/\.(pdf|txt|docx)$/i)) {
      setErrorMessage('Supported file formats are PDF, DOCX, or TXT.');
      return;
    }

    setErrorMessage(null);
    setSelectedFile(file);
    setResumeName(file.name);

    // Read File text
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setResumeText(text || `Uploaded Resume File: ${file.name}`);
    };
    reader.readAsText(file);
  };

  // Drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  // Preset Selection Helper
  const handleLoadSample = (sampleId: string) => {
    const sample = SAMPLE_RESUMES.find((s) => s.id === sampleId);
    if (sample) {
      setResumeName(sample.filename);
      setResumeText(sample.text);
      setJobTitle(SAMPLE_JOB_DESCRIPTIONS[0].title);
      setJobDescription(SAMPLE_JOB_DESCRIPTIONS[0].description);
      setSelectedFile(null);
      setErrorMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const textToAnalyze = resumeText.trim();
    if (!textToAnalyze) {
      setErrorMessage('Please upload a resume file or paste your resume text.');
      return;
    }

    if (!jobDescription.trim()) {
      setErrorMessage('Please paste a target Job Description.');
      return;
    }

    // Cycle through animated steps for smooth UX
    setAnalysisStep('Extracting skills & keywords...');
    const t1 = setTimeout(() => setAnalysisStep('Calculating TF-IDF & Cosine Similarity...'), 600);
    const t2 = setTimeout(() => setAnalysisStep('Executing Gemini 3.6 Flash ATS scoring...'), 1200);

    try {
      await onRunAnalysis({
        resumeText: textToAnalyze,
        jobTitle: jobTitle || 'Target Role',
        jobDescription: jobDescription.trim(),
        resumeName: resumeName || selectedFile?.name || 'Uploaded_Resume.pdf'
      });
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error executing ATS analysis.');
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 relative">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
          <Sparkles className="w-3 h-3" /> AI Resume Scanner & Matcher
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Upload & Analyze Your Resume</h1>
        <p className="text-slate-600 text-sm max-w-lg mx-auto">
          Upload your resume PDF or paste text alongside your target job description to compute your ATS score.
        </p>
      </div>

      {/* Quick Preset Selector Buttons */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 rounded-2xl text-slate-200 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400 shrink-0" />
          <span className="text-xs font-semibold">Test with Pre-Filled Presets:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_RESUMES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleLoadSample(s.id)}
              className="text-xs font-medium bg-slate-700 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg border border-slate-600 transition-all"
            >
              {s.title.split('(')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Error Message Display */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Form Container */}
      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xl space-y-8">
        
        {/* Step 1: Resume Upload Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">1</span>
              Resume Document
            </label>

            {/* Upload vs Text Tab Toggle */}
            <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeTab === 'upload' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Upload File (PDF)
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('text')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeTab === 'text' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-600'
                }`}
              >
                Paste Plain Text
              </button>
            </div>
          </div>

          {activeTab === 'upload' ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                isDragging
                  ? 'border-blue-500 bg-blue-50/50 scale-[1.01]'
                  : selectedFile
                  ? 'border-emerald-500 bg-emerald-50/30'
                  : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50/50'
              }`}
            >
              <input
                type="file"
                id="file-input"
                accept=".pdf,.docx,.txt"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                className="hidden"
              />
              <label htmlFor="file-input" className="cursor-pointer space-y-3 block">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto shadow-sm">
                  <UploadCloud className="w-6 h-6" />
                </div>

                {selectedFile ? (
                  <div className="space-y-1">
                    <div className="font-bold text-slate-900 text-sm flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {selectedFile.name}
                    </div>
                    <p className="text-xs text-slate-500">
                      {(selectedFile.size / 1024).toFixed(1)} KB — File selected. Click to change.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="font-bold text-slate-900 text-sm">
                      Drag & Drop your Resume PDF here, or <span className="text-blue-600 hover:underline">browse</span>
                    </p>
                    <p className="text-xs text-slate-400">Supports PDF, DOCX, TXT (Maximum size 5MB)</p>
                  </div>
                )}
              </label>
            </div>
          ) : (
            <div className="space-y-2">
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your plain text resume content here (Work Experience, Skills, Education, Projects)..."
                rows={8}
                className="w-full p-4 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono"
              />
            </div>
          )}
        </div>

        {/* Step 2: Target Job Description Section */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <label className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center">2</span>
              Target Job Description
            </label>

            <button
              type="button"
              onClick={() => {
                setJobTitle(SAMPLE_JOB_DESCRIPTIONS[0].title);
                setJobDescription(SAMPLE_JOB_DESCRIPTIONS[0].description);
              }}
              className="text-xs text-blue-600 hover:underline font-semibold flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" /> Insert Sample Job Posting
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target Job Title (Optional)</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Full Stack Engineer, Data Scientist"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Job Description Text *</label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job posting text here including qualifications, skills, and responsibilities..."
                rows={7}
                className="w-full p-4 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Submit Action Button */}
        <div className="pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={isAnalyzing}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-base shadow-xl shadow-blue-600/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white" />
                <span>{analysisStep}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Calculate ATS Match Score</span>
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};
