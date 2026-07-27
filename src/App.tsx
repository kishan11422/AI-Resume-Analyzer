import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingHero } from './components/LandingHero';
import { DashboardView } from './components/DashboardView';
import { UploadView } from './components/UploadView';
import { ResultView } from './components/ResultView';
import { HistoryView } from './components/HistoryView';
import { ProfileView } from './components/ProfileView';
import { AdminView } from './components/AdminView';
import { AuthModal } from './components/AuthModal';

import { User, AnalysisResult } from './types';
import { INITIAL_DEMO_USERS, INITIAL_DEMO_ANALYSES, SAMPLE_RESUMES, SAMPLE_JOB_DESCRIPTIONS } from './data/sampleData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [user, setUser] = useState<User | null>(INITIAL_DEMO_USERS[0]);
  const [users, setUsers] = useState<User[]>(INITIAL_DEMO_USERS);
  const [analyses, setAnalyses] = useState<AnalysisResult[]>(INITIAL_DEMO_ANALYSES);
  const [selectedResult, setSelectedResult] = useState<AnalysisResult | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);

  // Analysis API Execution
  const handleRunAnalysis = async (data: {
    resumeText: string;
    jobTitle: string;
    jobDescription: string;
    resumeName: string;
  }) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          userId: user?.id || 'guest',
        }),
      });

      if (!response.ok) {
        throw new Error('Analysis request failed with status ' + response.status);
      }

      const result: AnalysisResult = await response.json();
      setAnalyses((prev) => [result, ...prev]);
      setSelectedResult(result);
      setCurrentTab('result');
    } catch (error: any) {
      console.error('Error in handleRunAnalysis:', error);
      throw error;
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Quick 1-Click Sample Analysis
  const handleQuickSampleAnalyze = async () => {
    const sampleResume = SAMPLE_RESUMES[0];
    const sampleJd = SAMPLE_JOB_DESCRIPTIONS[0];
    await handleRunAnalysis({
      resumeText: sampleResume.text,
      jobTitle: sampleJd.title,
      jobDescription: sampleJd.description,
      resumeName: sampleResume.filename,
    });
  };

  // View specific report
  const handleViewResult = (result: AnalysisResult) => {
    setSelectedResult(result);
    setCurrentTab('result');
  };

  // Delete analysis
  const handleDeleteAnalysis = (id: string) => {
    setAnalyses((prev) => prev.filter((a) => a.id !== id));
    if (selectedResult?.id === id) {
      setSelectedResult(null);
      setCurrentTab('dashboard');
    }
  };

  // Delete user
  const handleDeleteUser = (userId: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== userId));
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Header Bar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onQuickSampleAnalyze={handleQuickSampleAnalyze}
      />

      {/* Main Content View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {currentTab === 'home' && (
          <LandingHero
            onStartUpload={() => setCurrentTab('upload')}
            onSelectSampleResume={async (sampleId) => {
              const sample = SAMPLE_RESUMES.find((s) => s.id === sampleId) || SAMPLE_RESUMES[0];
              const sampleJd = SAMPLE_JOB_DESCRIPTIONS[0];
              await handleRunAnalysis({
                resumeText: sample.text,
                jobTitle: sampleJd.title,
                jobDescription: sampleJd.description,
                resumeName: sample.filename,
              });
            }}
          />
        )}

        {currentTab === 'dashboard' && (
          <DashboardView
            analyses={analyses}
            onNavigateUpload={() => setCurrentTab('upload')}
            onViewResult={handleViewResult}
            onDeleteAnalysis={handleDeleteAnalysis}
          />
        )}

        {currentTab === 'upload' && (
          <UploadView
            onRunAnalysis={handleRunAnalysis}
            isAnalyzing={isAnalyzing}
          />
        )}

        {currentTab === 'result' && selectedResult && (
          <ResultView
            result={selectedResult}
            onBackToDashboard={() => setCurrentTab('dashboard')}
            onAnalyzeAnother={() => setCurrentTab('upload')}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            analyses={analyses}
            onViewResult={handleViewResult}
            onDeleteAnalysis={handleDeleteAnalysis}
          />
        )}

        {currentTab === 'profile' && user && (
          <ProfileView
            user={user}
            onUpdateUser={(updated) => {
              setUser((prev) => (prev ? { ...prev, ...updated } : null));
            }}
            onDeleteAccount={handleLogout}
          />
        )}

        {currentTab === 'admin' && user?.role === 'admin' && (
          <AdminView
            users={users}
            analyses={analyses}
            onDeleteUser={handleDeleteUser}
            onDeleteAnalysis={handleDeleteAnalysis}
          />
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(loggedUser) => {
          setUser(loggedUser);
          if (!users.some((u) => u.id === loggedUser.id)) {
            setUsers((prev) => [...prev, loggedUser]);
          }
        }}
      />

    </div>
  );
}
