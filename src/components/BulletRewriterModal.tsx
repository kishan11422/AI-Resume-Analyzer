import React, { useState } from 'react';
import {
  X,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Zap,
  TrendingUp,
  Award
} from 'lucide-react';

interface BulletRewriterModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBullet?: string;
}

interface Variation {
  type: string;
  text: string;
  reason: string;
}

export const BulletRewriterModal: React.FC<BulletRewriterModalProps> = ({
  isOpen,
  onClose,
  initialBullet = '',
}) => {
  const [bulletPoint, setBulletPoint] = useState(
    initialBullet || 'Responsible for managing software development and deployment.'
  );
  const [targetSkill, setTargetSkill] = useState('');
  const [variations, setVariations] = useState<Variation[]>([]);
  const [isRewriting, setIsRewriting] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleRewrite = async () => {
    if (!bulletPoint.trim()) return;
    setIsRewriting(true);
    try {
      const response = await fetch('/api/rewrite-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bulletPoint,
          targetSkill,
        }),
      });

      const data = await response.json();
      if (data.success && data.variations) {
        setVariations(data.variations);
      }
    } catch (err) {
      console.error('Error rewriting bullet point:', err);
    } finally {
      setIsRewriting(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center shadow-md">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Interactive Bullet Point Optimizer</h2>
              <p className="text-xs text-slate-400">Rewrite standard resume bullets into high-impact metric statements.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Input Sandbox */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Original Resume Bullet Point</label>
            <textarea
              value={bulletPoint}
              onChange={(e) => setBulletPoint(e.target.value)}
              rows={3}
              placeholder="e.g. Worked on building user authentication and database queries..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="w-full sm:w-1/2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Keyword to Highlight (Optional)</label>
              <input
                type="text"
                value={targetSkill}
                onChange={(e) => setTargetSkill(e.target.value)}
                placeholder="e.g. React, Microservices, CI/CD"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs text-slate-800 bg-white focus:ring-2 focus:ring-amber-500 outline-none"
              />
            </div>

            <button
              onClick={handleRewrite}
              disabled={isRewriting || !bulletPoint.trim()}
              className="w-full sm:w-auto mt-auto flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {isRewriting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  Generate 3 Variations
                </>
              )}
            </button>
          </div>
        </div>

        {/* Variations Output */}
        <div className="p-6 max-h-[50vh] overflow-y-auto space-y-4">
          {variations.length > 0 ? (
            <div className="space-y-4">
              {variations.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2 hover:border-amber-300 transition-colors relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1">
                      {idx === 0 && <TrendingUp className="w-3 h-3 text-amber-600" />}
                      {idx === 1 && <Award className="w-3 h-3 text-amber-600" />}
                      {idx === 2 && <Zap className="w-3 h-3 text-amber-600" />}
                      {item.type}
                    </span>

                    <button
                      onClick={() => handleCopy(item.text, idx)}
                      className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-500" /> Copy Bullet
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs font-semibold text-slate-900 leading-relaxed pt-1">
                    • {item.text}
                  </p>

                  <p className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <span className="font-semibold text-slate-700">Why this works:</span> {item.reason}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 space-y-2">
              <Zap className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm font-medium text-slate-600">Enter a bullet point above and click Optimize.</p>
              <p className="text-xs">Transform dull responsibility statements into measurable achievements.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
