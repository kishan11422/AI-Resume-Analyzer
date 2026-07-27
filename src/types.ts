export type UserRole = 'user' | 'admin';

export interface EducationTenth {
  schoolName: string;
  board: string; // e.g. CBSE, ICSE, State Board
  percentage: string;
  passingYear: string;
}

export interface EducationTwelfth {
  collegeName: string;
  stream: string; // e.g. MPC, BiPC, Science, Commerce, Diploma
  percentage: string;
  passingYear: string;
}

export interface EducationDegree {
  university: string;
  degree: string; // e.g. B.Tech, B.Sc, B.E., B.Com, BCA
  major: string; // e.g. Computer Science, IT, Electronics
  cgpa: string;
  graduationYear: string;
}

export interface EducationDetails {
  tenth?: EducationTenth;
  twelfth?: EducationTwelfth;
  ug?: EducationDegree;
  pg?: EducationDegree;
}

export interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
  techStack?: string;
  education?: EducationDetails;
}

export interface SkillItem {
  name: string;
  category: string;
  frequency?: number;
  importance?: 'high' | 'medium' | 'low';
}

export interface BulletImprovement {
  original: string;
  suggestion: string;
  reason: string;
}

export interface ScoreBreakdown {
  hardSkillsScore: number;
  softSkillsScore: number;
  experienceRelevance: number;
  formattingScore: number;
  keywordDensity: number;
}

export interface AnalysisResult {
  id: string;
  userId: string;
  resumeName: string;
  resumeText: string;
  jobTitle: string;
  jobDescription: string;
  atsScore: number;
  breakdown: ScoreBreakdown;
  matchedSkills: SkillItem[];
  missingSkills: SkillItem[];
  suggestions: string[];
  strengths: string[];
  improvedBulletPoints: BulletImprovement[];
  createdAt: string;
}

export interface DashboardStats {
  totalAnalyses: number;
  averageAts: number;
  highestAts: number;
  recentAnalyses: AnalysisResult[];
}
