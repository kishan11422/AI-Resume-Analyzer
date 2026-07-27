import React, { useState } from 'react';
import { User } from '../types';
import { INITIAL_DEMO_USERS } from '../data/sampleData';
import {
  X,
  Mail,
  Lock,
  User as UserIcon,
  LogIn,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  GraduationCap,
  Phone,
  Code,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [registerStep, setRegisterStep] = useState<1 | 2>(1);

  // Account details
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [techStack, setTechStack] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Education details
  const [tenthSchool, setTenthSchool] = useState('');
  const [tenthBoard, setTenthBoard] = useState('CBSE');
  const [tenthPercentage, setTenthPercentage] = useState('');
  const [tenthYear, setTenthYear] = useState('');

  const [twelfthCollege, setTwelfthCollege] = useState('');
  const [twelfthStream, setTwelfthStream] = useState('MPC (Maths, Physics, Chemistry)');
  const [twelfthPercentage, setTwelfthPercentage] = useState('');
  const [twelfthYear, setTwelfthYear] = useState('');

  const [ugUniversity, setUgUniversity] = useState('');
  const [ugDegree, setUgDegree] = useState('B.Tech');
  const [ugMajor, setUgMajor] = useState('Computer Science');
  const [ugCgpa, setUgCgpa] = useState('');
  const [ugYear, setUgYear] = useState('');

  const [pgUniversity, setPgUniversity] = useState('');
  const [pgDegree, setPgDegree] = useState('');
  const [pgCgpa, setPgCgpa] = useState('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleQuickLogin = (role: 'user' | 'admin') => {
    const demoUser = INITIAL_DEMO_USERS.find((u) => u.role === role) || INITIAL_DEMO_USERS[0];
    onLoginSuccess(demoUser);
    onClose();
  };

  const handleNextStepOrSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (mode === 'login') {
      if (!email.trim() || !password.trim()) {
        setErrorMessage('Please enter both Email and Password.');
        return;
      }
      const newUser: User = {
        id: 'u-' + Date.now(),
        username: email.split('@')[0],
        email,
        role: 'user',
        createdAt: new Date().toISOString(),
      };
      onLoginSuccess(newUser);
      onClose();
      return;
    }

    // Mode is register
    if (registerStep === 1) {
      if (!email.trim() || !password.trim() || !username.trim()) {
        setErrorMessage('Please fill in Username, Email, and Password.');
        return;
      }
      setRegisterStep(2);
      return;
    }

    // Step 2 submit
    const newUser: User = {
      id: 'u-' + Date.now(),
      username: username || email.split('@')[0],
      email,
      phone,
      techStack,
      role: 'user',
      createdAt: new Date().toISOString(),
      education: {
        tenth: tenthSchool ? {
          schoolName: tenthSchool,
          board: tenthBoard,
          percentage: tenthPercentage,
          passingYear: tenthYear
        } : undefined,
        twelfth: twelfthCollege ? {
          collegeName: twelfthCollege,
          stream: twelfthStream,
          percentage: twelfthPercentage,
          passingYear: twelfthYear
        } : undefined,
        ug: ugUniversity ? {
          university: ugUniversity,
          degree: ugDegree,
          major: ugMajor,
          cgpa: ugCgpa,
          graduationYear: ugYear
        } : undefined,
        pg: pgUniversity ? {
          university: pgUniversity,
          degree: pgDegree,
          major: '',
          cgpa: pgCgpa,
          graduationYear: ''
        } : undefined
      }
    };

    onLoginSuccess(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4 overflow-y-auto">
      
      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-6 text-center space-y-1.5">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center mx-auto shadow-md">
            <LogIn className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-bold">
            {mode === 'login' ? 'Sign In to Your Account' : 'Candidate Registration Form'}
          </h2>
          <p className="text-xs text-slate-400">
            {mode === 'login'
              ? 'Access saved ATS score reports, resume analytics, and cover letter tools.'
              : registerStep === 1
              ? 'Step 1 of 2: Basic Account Credentials'
              : 'Step 2 of 2: Academic & Education Background (10th, 12th, UG, PG)'}
          </p>
        </div>

        {/* Quick Demo Sign In Bar */}
        {mode === 'login' && (
          <div className="p-3 bg-slate-50 border-b border-slate-200 space-y-1.5 text-center">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Instant 1-Click Demo Access</div>
            <div className="flex gap-2 justify-center">
              <button
                type="button"
                onClick={() => handleQuickLogin('user')}
                className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Demo Candidate
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin('admin')}
                className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
              >
                <ShieldCheck className="w-3.5 h-3.5" /> Demo Admin
              </button>
            </div>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleNextStepOrSubmit} className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          
          {errorMessage && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" onClick={(e) => { e.preventDefault(); alert('Password reset link sent to email.'); }} className="text-blue-600 hover:underline font-semibold">
                  Forgot password?
                </a>
              </div>
            </>
          )}

          {/* REGISTER STEP 1 */}
          {mode === 'register' && registerStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Username</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. AlexMorgan"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Tech Stack & Key Skills</label>
                <div className="relative">
                  <Code className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={techStack}
                    onChange={(e) => setTechStack(e.target.value)}
                    placeholder="e.g. React, Node.js, Python, PostgreSQL, AWS"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* REGISTER STEP 2: EDUCATION DETAILS */}
          {mode === 'register' && registerStep === 2 && (
            <div className="space-y-5">
              
              {/* 10th Standard Details */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-200 pb-2">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  1. 10th Standard (Secondary Education)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">School Name</label>
                    <input
                      type="text"
                      value={tenthSchool}
                      onChange={(e) => setTenthSchool(e.target.value)}
                      placeholder="e.g. St. Mary High School"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Board</label>
                    <select
                      value={tenthBoard}
                      onChange={(e) => setTenthBoard(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      <option value="CBSE">CBSE</option>
                      <option value="ICSE">ICSE</option>
                      <option value="State Board">State Board</option>
                      <option value="International">IB / International</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Percentage / CGPA</label>
                    <input
                      type="text"
                      value={tenthPercentage}
                      onChange={(e) => setTenthPercentage(e.target.value)}
                      placeholder="e.g. 92.5%"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Year of Passing</label>
                    <input
                      type="text"
                      value={tenthYear}
                      onChange={(e) => setTenthYear(e.target.value)}
                      placeholder="e.g. 2016"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 12th / Intermediate Details */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-200 pb-2">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  2. 12th / Intermediate / Diploma
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">College Name</label>
                    <input
                      type="text"
                      value={twelfthCollege}
                      onChange={(e) => setTwelfthCollege(e.target.value)}
                      placeholder="e.g. Junior College"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Stream / Branch</label>
                    <input
                      type="text"
                      value={twelfthStream}
                      onChange={(e) => setTwelfthStream(e.target.value)}
                      placeholder="e.g. MPC / Science / Diploma"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Percentage / CGPA</label>
                    <input
                      type="text"
                      value={twelfthPercentage}
                      onChange={(e) => setTwelfthPercentage(e.target.value)}
                      placeholder="e.g. 94.0%"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Year of Passing</label>
                    <input
                      type="text"
                      value={twelfthYear}
                      onChange={(e) => setTwelfthYear(e.target.value)}
                      placeholder="e.g. 2018"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Undergraduate Degree Details */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-200 pb-2">
                  <GraduationCap className="w-4 h-4 text-emerald-600" />
                  3. Undergraduate / Degree (B.Tech, B.Sc, BCA, etc.)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">University / College</label>
                    <input
                      type="text"
                      value={ugUniversity}
                      onChange={(e) => setUgUniversity(e.target.value)}
                      placeholder="e.g. UC Berkeley / IIT"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Degree & Major</label>
                    <input
                      type="text"
                      value={ugDegree}
                      onChange={(e) => setUgDegree(e.target.value)}
                      placeholder="e.g. B.Tech Computer Science"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">CGPA / Grade</label>
                    <input
                      type="text"
                      value={ugCgpa}
                      onChange={(e) => setUgCgpa(e.target.value)}
                      placeholder="e.g. 8.8 / 10"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Graduation Year</label>
                    <input
                      type="text"
                      value={ugYear}
                      onChange={(e) => setUgYear(e.target.value)}
                      placeholder="e.g. 2022"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Postgraduate Degree (Optional) */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800 border-b border-slate-200 pb-2">
                  <GraduationCap className="w-4 h-4 text-purple-600" />
                  4. Post Graduate / Masters (Optional)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">University Name</label>
                    <input
                      type="text"
                      value={pgUniversity}
                      onChange={(e) => setPgUniversity(e.target.value)}
                      placeholder="e.g. Stanford University"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Degree Title</label>
                    <input
                      type="text"
                      value={pgDegree}
                      onChange={(e) => setPgDegree(e.target.value)}
                      placeholder="e.g. M.S. Data Science"
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-2">
            {mode === 'register' && registerStep === 2 && (
              <button
                type="button"
                onClick={() => setRegisterStep(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100 transition-colors"
              >
                Back to Step 1
              </button>
            )}

            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              {mode === 'login' ? (
                'Sign In'
              ) : registerStep === 1 ? (
                <>
                  Next: Education Details <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Complete Registration
                </>
              )}
            </button>
          </div>

          <div className="text-center pt-2 text-xs text-slate-500">
            {mode === 'login' ? (
              <span>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('register'); setRegisterStep(1); setErrorMessage(null); }}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Register now with Education details
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => { setMode('login'); setErrorMessage(null); }}
                  className="text-blue-600 font-bold hover:underline"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>

        </form>

      </div>

    </div>
  );
};

