import React, { useState } from 'react';
import { User } from '../types';
import {
  User as UserIcon,
  Mail,
  Lock,
  ShieldCheck,
  Check,
  AlertCircle,
  Save,
  Trash2,
  GraduationCap,
  Phone,
  Code,
  Briefcase
} from 'lucide-react';

interface ProfileViewProps {
  user: User;
  onUpdateUser: (updated: Partial<User>) => void;
  onDeleteAccount: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onUpdateUser,
  onDeleteAccount,
}) => {
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || '');
  const [techStack, setTechStack] = useState(user.techStack || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Education fields
  const [tenthSchool, setTenthSchool] = useState(user.education?.tenth?.schoolName || '');
  const [tenthBoard, setTenthBoard] = useState(user.education?.tenth?.board || 'CBSE');
  const [tenthPct, setTenthPct] = useState(user.education?.tenth?.percentage || '');
  const [tenthYear, setTenthYear] = useState(user.education?.tenth?.passingYear || '');

  const [twelfthCollege, setTwelfthCollege] = useState(user.education?.twelfth?.collegeName || '');
  const [twelfthStream, setTwelfthStream] = useState(user.education?.twelfth?.stream || '');
  const [twelfthPct, setTwelfthPct] = useState(user.education?.twelfth?.percentage || '');
  const [twelfthYear, setTwelfthYear] = useState(user.education?.twelfth?.passingYear || '');

  const [ugUniv, setUgUniv] = useState(user.education?.ug?.university || '');
  const [ugDegree, setUgDegree] = useState(user.education?.ug?.degree || '');
  const [ugMajor, setUgMajor] = useState(user.education?.ug?.major || '');
  const [ugCgpa, setUgCgpa] = useState(user.education?.ug?.cgpa || '');
  const [ugYear, setUgYear] = useState(user.education?.ug?.graduationYear || '');

  const [pgUniv, setPgUniv] = useState(user.education?.pg?.university || '');
  const [pgDegree, setPgDegree] = useState(user.education?.pg?.degree || '');
  const [pgCgpa, setPgCgpa] = useState(user.education?.pg?.cgpa || '');

  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage(null);
    setErrorMessage(null);

    if (!username.trim() || !email.trim()) {
      setErrorMessage('Username and Email are required.');
      return;
    }

    if (newPassword && newPassword !== confirmPassword) {
      setErrorMessage('New passwords do not match.');
      return;
    }

    onUpdateUser({
      username,
      email,
      phone,
      techStack,
      education: {
        tenth: tenthSchool ? {
          schoolName: tenthSchool,
          board: tenthBoard,
          percentage: tenthPct,
          passingYear: tenthYear,
        } : undefined,
        twelfth: twelfthCollege ? {
          collegeName: twelfthCollege,
          stream: twelfthStream,
          percentage: twelfthPct,
          passingYear: twelfthYear,
        } : undefined,
        ug: ugUniv ? {
          university: ugUniv,
          degree: ugDegree,
          major: ugMajor,
          cgpa: ugCgpa,
          graduationYear: ugYear,
        } : undefined,
        pg: pgUniv ? {
          university: pgUniv,
          degree: pgDegree,
          major: '',
          cgpa: pgCgpa,
          graduationYear: '',
        } : undefined,
      },
    });

    setNewPassword('');
    setConfirmPassword('');
    setSuccessMessage('Profile and Education background successfully updated!');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 py-4">
      
      {/* Profile Header */}
      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 text-white shadow-xl flex flex-col sm:flex-row items-center gap-5">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-extrabold text-3xl flex items-center justify-center shadow-lg shrink-0">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h1 className="text-2xl font-bold">{user.username}</h1>
          <p className="text-xs text-slate-400">{user.email} • {user.phone || 'No phone set'}</p>
          {user.techStack && (
            <p className="text-xs font-medium text-amber-300 flex items-center gap-1 justify-center sm:justify-start pt-1">
              <Code className="w-3.5 h-3.5" /> Stack: {user.techStack}
            </p>
          )}
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 mt-2">
            <ShieldCheck className="w-3 h-3 text-blue-400" />
            System Role: {user.role.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Messages */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Profile & Education Form */}
      <form onSubmit={handleUpdateProfile} className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-8">
        
        {/* Account Settings */}
        <div className="space-y-4">
          <h3 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
            <UserIcon className="w-5 h-5 text-blue-600" /> Personal Details & Tech Stack
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Username</label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-5678"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Tech Stack</label>
              <div className="relative">
                <Code className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  placeholder="React, TypeScript, AWS, Python"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">New Password (Optional)</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Confirm New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full Education Profile */}
        <div className="space-y-6 pt-4 border-t border-slate-100">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" /> Academic & Education History
          </h3>

          {/* 10th Standard */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span> 10th Standard (Secondary Education)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">School Name</label>
                <input
                  type="text"
                  value={tenthSchool}
                  onChange={(e) => setTenthSchool(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Board</label>
                <input
                  type="text"
                  value={tenthBoard}
                  onChange={(e) => setTenthBoard(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Percentage / Marks</label>
                <input
                  type="text"
                  value={tenthPct}
                  onChange={(e) => setTenthPct(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Passing Year</label>
                <input
                  type="text"
                  value={tenthYear}
                  onChange={(e) => setTenthYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* 12th / Intermediate / Diploma */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span> 12th / Intermediate / Diploma
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">College Name</label>
                <input
                  type="text"
                  value={twelfthCollege}
                  onChange={(e) => setTwelfthCollege(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Stream / Branch</label>
                <input
                  type="text"
                  value={twelfthStream}
                  onChange={(e) => setTwelfthStream(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Percentage / Marks</label>
                <input
                  type="text"
                  value={twelfthPct}
                  onChange={(e) => setTwelfthPct(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Passing Year</label>
                <input
                  type="text"
                  value={twelfthYear}
                  onChange={(e) => setTwelfthYear(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Undergraduate Degree */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span> Undergraduate / Degree (B.Tech, B.Sc, BCA)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">University / Institute</label>
                <input
                  type="text"
                  value={ugUniv}
                  onChange={(e) => setUgUniv(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Degree Title</label>
                <input
                  type="text"
                  value={ugDegree}
                  onChange={(e) => setUgDegree(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Major / Stream</label>
                <input
                  type="text"
                  value={ugMajor}
                  onChange={(e) => setUgMajor(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">CGPA / Percentage</label>
                <input
                  type="text"
                  value={ugCgpa}
                  onChange={(e) => setUgCgpa(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Postgraduate Degree */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-600"></span> Postgraduate / Masters (Optional)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">University</label>
                <input
                  type="text"
                  value={pgUniv}
                  onChange={(e) => setPgUniv(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Degree Title</label>
                <input
                  type="text"
                  value={pgDegree}
                  onChange={(e) => setPgDegree(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
          >
            <Save className="w-4 h-4" /> Save Profile Details
          </button>

          <button
            type="button"
            onClick={onDeleteAccount}
            className="flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-2 rounded-xl transition-colors"
          >
            <Trash2 className="w-4 h-4" /> Delete Account
          </button>
        </div>

      </form>

    </div>
  );
};

