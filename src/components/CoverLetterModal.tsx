import React, { useState } from 'react';
import {
  X,
  FileText,
  Copy,
  Check,
  Download,
  Sparkles,
  RefreshCw,
  Send
} from 'lucide-react';

interface CoverLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeText: string;
  jobTitle: string;
  jobDescription: string;
}

interface CoverLetter {
  salutation: string;
  opening: string;
  bodyParagraph1: string;
  bodyParagraph2: string;
  closing: string;
  signOff: string;
}

export const CoverLetterModal: React.FC<CoverLetterModalProps> = ({
  isOpen,
  onClose,
  resumeText,
  jobTitle,
  jobDescription,
}) => {
  const [companyName, setCompanyName] = useState('');
  const [tone, setTone] = useState('Professional & Enthusiastic');
  const [letter, setLetter] = useState<CoverLetter | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          jobTitle,
          jobDescription,
          companyName: companyName || 'the Hiring Team',
          tone,
        }),
      });

      const data = await response.json();
      if (data.success && data.letter) {
        setLetter(data.letter);
      }
    } catch (err) {
      console.error('Error generating cover letter:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const getFullText = () => {
    if (!letter) return '';
    return `${letter.salutation}\n\n${letter.opening}\n\n${letter.bodyParagraph1}\n\n${letter.bodyParagraph2}\n\n${letter.closing}\n\n${letter.signOff}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getFullText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([getFullText()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Cover_Letter_${jobTitle.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h2 className="text-lg font-bold">AI Tailored Cover Letter Generator</h2>
              <p className="text-xs text-slate-400">Craft a custom application letter optimized for this position.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Hiring Manager Name</label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Acme Corp Hiring Team"
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Writing Tone & Style</label>
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="Professional & Enthusiastic">Professional & Enthusiastic</option>
              <option value="Executive & Direct">Executive & Direct</option>
              <option value="Technical & Analytical">Technical & Analytical</option>
              <option value="Creative & Bold">Creative & Bold</option>
            </select>
          </div>

          <div className="sm:col-span-2 pt-1 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  Generating Letter...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {letter ? 'Regenerate Cover Letter' : 'Generate Cover Letter'}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div className="p-6 max-h-[50vh] overflow-y-auto space-y-4">
          {letter ? (
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-slate-800 text-xs leading-relaxed font-sans whitespace-pre-line space-y-3">
              <p className="font-semibold text-slate-900">{letter.salutation}</p>
              <p>{letter.opening}</p>
              <p>{letter.bodyParagraph1}</p>
              <p>{letter.bodyParagraph2}</p>
              <p>{letter.closing}</p>
              <p className="font-semibold text-slate-900">{letter.signOff}</p>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-medium text-slate-600">No cover letter generated yet.</p>
              <p className="text-xs">Click "Generate Cover Letter" above to create an optimized letter in seconds.</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {letter && (
          <div className="p-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Ready to include with your job application.
            </span>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy Letter'}
              </button>

              <button
                onClick={handleDownload}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                Download TXT
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
