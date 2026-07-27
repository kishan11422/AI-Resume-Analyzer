import React from 'react';
import { FileCheck2, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <span className="font-bold text-white text-lg">AI Resume Analyzer</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Empowering job seekers and tech professionals with production-grade AI resume scoring, precise keyword extraction, and ATS match optimization.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:vkishanreddy79@gmail.com" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-3">Core Capabilities</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer">
                <Sparkles className="w-3 h-3 text-blue-500" /> Natural Language Processing
              </li>
              <li className="flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer">
                <Sparkles className="w-3 h-3 text-blue-500" /> Cosine Similarity & TF-IDF
              </li>
              <li className="flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer">
                <Sparkles className="w-3 h-3 text-blue-500" /> PDF Resume Text Extraction
              </li>
              <li className="flex items-center gap-1.5 hover:text-blue-400 transition-colors cursor-pointer">
                <Sparkles className="w-3 h-3 text-blue-500" /> Bullet Point Rewriter
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-200 text-sm mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">TypeScript</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">React 19</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Gemini 3.6 Flash</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Express</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">Tailwind CSS</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">TF-IDF</span>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} AI Resume Analyzer. Production-ready GitHub portfolio app.
          </div>
          <div className="flex items-center gap-1 mt-2 sm:mt-0">
            Engineered with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" /> for precision job applications.
          </div>
        </div>
      </div>
    </footer>
  );
};
