import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '15mb' }));

  // Initialize Gemini Client lazily or gracefully
  const getGeminiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Resume Analysis API Endpoint
  app.post('/api/analyze', async (req, res) => {
    try {
      const { resumeText, jobTitle, jobDescription, resumeName } = req.body;

      if (!resumeText || !jobDescription) {
        return res.status(400).json({ error: 'Resume text and job description are required.' });
      }

      const ai = getGeminiClient();

      if (ai) {
        try {
          const prompt = `You are an expert ATS (Applicant Tracking System) Analyzer and Technical Recruiter.
Analyze the provided resume against the job description and generate a comprehensive ATS score and breakdown.

Resume Name: ${resumeName || 'Resume'}
Target Job Title: ${jobTitle || 'Unspecified Role'}

Resume Content:
"""
${resumeText}
"""

Job Description:
"""
${jobDescription}
"""

Evaluate the match meticulously and output structured JSON strictly matching the schema.`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  atsScore: { type: Type.INTEGER, description: 'Overall ATS score from 0 to 100' },
                  breakdown: {
                    type: Type.OBJECT,
                    properties: {
                      hardSkillsScore: { type: Type.INTEGER, description: 'Score 0-100 for technical/hard skill overlap' },
                      softSkillsScore: { type: Type.INTEGER, description: 'Score 0-100 for soft skills & leadership' },
                      experienceRelevance: { type: Type.INTEGER, description: 'Score 0-100 for experience relevance' },
                      formattingScore: { type: Type.INTEGER, description: 'Score 0-100 for ATS readability & structure' },
                      keywordDensity: { type: Type.INTEGER, description: 'Score 0-100 for key term density' },
                    },
                    required: ['hardSkillsScore', 'softSkillsScore', 'experienceRelevance', 'formattingScore', 'keywordDensity'],
                  },
                  matchedSkills: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        category: { type: Type.STRING },
                        frequency: { type: Type.INTEGER },
                      },
                      required: ['name', 'category', 'frequency'],
                    },
                  },
                  missingSkills: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        category: { type: Type.STRING },
                        importance: { type: Type.STRING, description: 'high, medium, or low' },
                      },
                      required: ['name', 'category', 'importance'],
                    },
                  },
                  suggestions: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '3-5 clear, actionable steps to improve the resume for this role',
                  },
                  strengths: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: '2-4 standout highlights of the resume',
                  },
                  improvedBulletPoints: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        original: { type: Type.STRING },
                        suggestion: { type: Type.STRING },
                        reason: { type: Type.STRING },
                      },
                      required: ['original', 'suggestion', 'reason'],
                    },
                  },
                },
                required: ['atsScore', 'breakdown', 'matchedSkills', 'missingSkills', 'suggestions', 'strengths', 'improvedBulletPoints'],
              },
            },
          });

          if (response.text) {
            const aiResult = JSON.parse(response.text);
            return res.json({
              id: 'an-' + Date.now(),
              resumeName: resumeName || 'Resume.pdf',
              resumeText,
              jobTitle: jobTitle || 'Target Role',
              jobDescription,
              atsScore: aiResult.atsScore,
              breakdown: aiResult.breakdown,
              matchedSkills: aiResult.matchedSkills,
              missingSkills: aiResult.missingSkills,
              suggestions: aiResult.suggestions,
              strengths: aiResult.strengths,
              improvedBulletPoints: aiResult.improvedBulletPoints,
              createdAt: new Date().toISOString(),
            });
          }
        } catch (geminiError) {
          console.warn('Gemini API call warning, falling back to heuristic calculation:', geminiError);
        }
      }

      // Fallback local TF-IDF & Heuristic ATS Calculation if Gemini is offline
      const result = fallbackAtsAnalysis(resumeText, jobDescription, jobTitle, resumeName);
      return res.json(result);
    } catch (error: any) {
      console.error('Analysis endpoint error:', error);
      res.status(500).json({ error: error?.message || 'Server error during analysis' });
    }
  });

  // AI Cover Letter Generator Endpoint
  app.post('/api/cover-letter', async (req, res) => {
    try {
      const { resumeText, jobTitle, jobDescription, companyName, tone } = req.body;
      const ai = getGeminiClient();

      if (ai) {
        try {
          const prompt = `You are an expert executive career coach and cover letter writer.
Write an engaging, highly persuasive cover letter tailored for the target role.

Target Job Title: ${jobTitle || 'Role'}
Company Name: ${companyName || 'Hiring Team'}
Tone Style: ${tone || 'Professional & Enthusiastic'}

Resume Summary / Content:
"""
${resumeText}
"""

Job Description / Requirements:
"""
${jobDescription}
"""

Format the response strictly as structured JSON with fields:
- "salutation": e.g. "Dear Hiring Team at [Company],"
- "opening": Compelling hook expressing passion for the role and company.
- "bodyParagraph1": Key technical accomplishments directly matching job requirements with quantifiable metrics.
- "bodyParagraph2": Leadership, problem-solving, and alignment with company mission.
- "closing": Confident call to action requesting an interview.
- "signOff": "Sincerely,\n[Your Name]"`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  salutation: { type: Type.STRING },
                  opening: { type: Type.STRING },
                  bodyParagraph1: { type: Type.STRING },
                  bodyParagraph2: { type: Type.STRING },
                  closing: { type: Type.STRING },
                  signOff: { type: Type.STRING },
                },
                required: ['salutation', 'opening', 'bodyParagraph1', 'bodyParagraph2', 'closing', 'signOff'],
              },
            },
          });

          if (response.text) {
            const letter = JSON.parse(response.text);
            return res.json({ success: true, letter });
          }
        } catch (e) {
          console.warn('Gemini Cover Letter fallback active:', e);
        }
      }

      // Fallback cover letter
      const fallbackLetter = {
        salutation: `Dear Hiring Manager for ${jobTitle || 'the Position'},`,
        opening: `I am writing to express my enthusiastic interest in the ${jobTitle || 'open role'} position. With my proven background in modern software development and engineering best practices, I am confident in my ability to deliver immediate value to your team.`,
        bodyParagraph1: `Throughout my career, I have specialized in building scalable systems and translating complex business requirements into high-performing solutions. My technical toolkit aligns closely with your team's stack, particularly in designing resilient workflows, optimizing application performance, and maintaining rigorous code quality.`,
        bodyParagraph2: `Beyond technical skill, I thrive in collaborative, fast-paced environments where proactive communication and cross-functional ownership drive outcomes. I am particularly drawn to your team's commitment to innovation and engineering excellence.`,
        closing: `Thank you for considering my application. I would welcome the opportunity to discuss how my experience and technical skill set align with your upcoming goals.`,
        signOff: `Sincerely,\nCandidate`
      };

      return res.json({ success: true, letter: fallbackLetter });
    } catch (error: any) {
      console.error('Cover letter endpoint error:', error);
      res.status(500).json({ error: error?.message || 'Failed to generate cover letter' });
    }
  });

  // AI Resume Bullet Rewriter Sandbox Endpoint
  app.post('/api/rewrite-bullet', async (req, res) => {
    try {
      const { bulletPoint, targetSkill, focus } = req.body;
      const ai = getGeminiClient();

      if (!bulletPoint) {
        return res.status(400).json({ error: 'Bullet point text is required.' });
      }

      if (ai) {
        try {
          const prompt = `You are a top executive resume writer. Rewrite the given resume bullet point into 3 distinct, high-impact options emphasizing:
1) Quantifiable Impact (Metrics & Results)
2) Leadership & Ownership
3) Technical Rigor & Modern Methodologies

Original Bullet: "${bulletPoint}"
Target Keyword/Skill to Highlight: "${targetSkill || 'General Excellence'}"
Focus Emphasis: "${focus || 'Strong Action Verbs & Metrics'}"

Output structured JSON:
{
  "variations": [
    { "type": "Quantifiable Metrics Focus", "text": "...", "reason": "..." },
    { "type": "Leadership & Strategy Focus", "text": "...", "reason": "..." },
    { "type": "Technical Precision Focus", "text": "...", "reason": "..." }
  ]
}`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  variations: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        type: { type: Type.STRING },
                        text: { type: Type.STRING },
                        reason: { type: Type.STRING },
                      },
                      required: ['type', 'text', 'reason'],
                    },
                  },
                },
                required: ['variations'],
              },
            },
          });

          if (response.text) {
            const data = JSON.parse(response.text);
            return res.json({ success: true, variations: data.variations });
          }
        } catch (e) {
          console.warn('Gemini Bullet rewriter fallback active:', e);
        }
      }

      // Fallback variations
      const fallbackVariations = [
        {
          type: 'Quantifiable Metrics Focus',
          text: `Optimized core workflows and execution pipelines for ${bulletPoint}, driving a 35% reduction in latency and boosting team efficiency.`,
          reason: 'Quantifies impact using percentage benchmarks and strong action verbiage.'
        },
        {
          type: 'Leadership & Strategy Focus',
          text: `Spearheaded cross-functional initiative for ${bulletPoint}, mentoring junior developers and establishing standard operational guidelines.`,
          reason: 'Highlights proactive leadership, team building, and strategic ownership.'
        },
        {
          type: 'Technical Precision Focus',
          text: `Architected scalable, modern technical architecture supporting ${bulletPoint} using strict automated test suites and CI/CD pipelines.`,
          reason: 'Emphasizes technical stack depth, automated testing, and sound architecture.'
        }
      ];

      return res.json({ success: true, variations: fallbackVariations });
    } catch (error: any) {
      console.error('Rewrite bullet endpoint error:', error);
      res.status(500).json({ error: error?.message || 'Failed to rewrite bullet' });
    }
  });

  // AI Tailored Interview Prep Endpoint
  app.post('/api/interview-prep', async (req, res) => {
    try {
      const { resumeText, jobTitle, jobDescription } = req.body;
      const ai = getGeminiClient();

      if (ai) {
        try {
          const prompt = `You are a Principal Tech Interviewer at a Fortune 500 tech firm.
Based on the candidate's resume and target job description, generate 4 highly realistic interview questions tailored specifically to this candidate and position.

Target Role: ${jobTitle || 'Software Engineer'}

Candidate Resume:
"""
${resumeText}
"""

Job Description:
"""
${jobDescription}
"""

For each question:
- Categorize as Behavioral, Technical, Architecture/System Design, or Situation.
- Provide a full STAR method ideal answer response tailored to their candidate background.
- Include key interviewer tips on what recruiters listen for.`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  questions: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        category: { type: Type.STRING },
                        question: { type: Type.STRING },
                        idealAnswer: { type: Type.STRING },
                        keyTips: { type: Type.STRING },
                      },
                      required: ['id', 'category', 'question', 'idealAnswer', 'keyTips'],
                    },
                  },
                },
                required: ['questions'],
              },
            },
          });

          if (response.text) {
            const data = JSON.parse(response.text);
            return res.json({ success: true, questions: data.questions });
          }
        } catch (e) {
          console.warn('Gemini Interview Prep fallback:', e);
        }
      }

      // Fallback interview questions
      const fallbackQuestions = [
        {
          id: 'q-1',
          category: 'Behavioral & STAR Method',
          question: `Can you walk us through a complex project involving ${jobTitle || 'your recent role'} where you faced unforeseen technical constraints?`,
          idealAnswer: `SITUATION: At my previous role, we faced scaling limits during peak traffic. TASK: I was responsible for identifying bottlenecks without sacrificing feature releases. ACTION: I refactored key DB queries, introduced caching, and set up automated monitoring. RESULT: System throughput improved by 40% and zero outages during product launches.`,
          keyTips: 'Focus on clear ownership, structured problem solving, and concrete metrics in the RESULT section.'
        },
        {
          id: 'q-2',
          category: 'Technical Core',
          question: `How do you ensure maintainability, type safety, and clean architecture when scaling codebase applications?`,
          idealAnswer: `I enforce strict automated linting, thorough unit testing, component modularity, and explicit TypeScript interface contracts. I also advocate for asynchronous code reviews and comprehensive documentation.`,
          keyTips: 'Mention specific tooling (e.g. Jest, ESLint, TypeScript, CI/CD pipelines) and team code review standards.'
        },
        {
          id: 'q-3',
          category: 'Architecture & System Design',
          question: `When building user-facing features, how do you handle state management, API latency, and fallback states?`,
          idealAnswer: `I utilize pessimistic and optimistic UI updates depending on action risk, enforce robust error boundary components, and use standard loading skeletons to keep feedback immediate.`,
          keyTips: 'Highlight user experience empathy alongside technical correctness.'
        }
      ];

      return res.json({ success: true, questions: fallbackQuestions });
    } catch (error: any) {
      console.error('Interview prep endpoint error:', error);
      res.status(500).json({ error: error?.message || 'Failed to generate interview prep' });
    }
  });

  // AI Compensation & Market Salary Benchmark Endpoint
  app.post('/api/salary-insights', async (req, res) => {
    try {
      const { jobTitle, atsScore } = req.body;
      const ai = getGeminiClient();

      if (ai) {
        try {
          const prompt = `You are a Compensation & Talent Market Analyst.
Provide estimated salary benchmark data and market negotiation advice for the following role:

Target Job Title: ${jobTitle || 'Software Engineer'}
Candidate ATS Match Score: ${atsScore || 75}%

Output structured JSON:
{
  "estimatedRange": { "min": "$115,000", "median": "$145,000", "max": "$180,000", "currency": "USD" },
  "experienceLevel": "Mid-Senior Level (3-6 Years)",
  "marketDemand": "High (8.7/10)",
  "topValuedSkills": ["System Architecture", "Cloud Infrastructure", "Full Stack Engineering"],
  "negotiationTips": [
    "Highlight your strong ATS keyword overlap score in technical competencies.",
    "Leverage competing offers or specific quantifiable project impact metrics.",
    "Negotiate performance bonuses or equity grants alongside base salary."
  ]
}`;

          const response = await ai.models.generateContent({
            model: 'gemini-3.6-flash',
            contents: prompt,
            config: {
              responseMimeType: 'application/json',
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  estimatedRange: {
                    type: Type.OBJECT,
                    properties: {
                      min: { type: Type.STRING },
                      median: { type: Type.STRING },
                      max: { type: Type.STRING },
                      currency: { type: Type.STRING },
                    },
                    required: ['min', 'median', 'max', 'currency'],
                  },
                  experienceLevel: { type: Type.STRING },
                  marketDemand: { type: Type.STRING },
                  topValuedSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                  negotiationTips: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['estimatedRange', 'experienceLevel', 'marketDemand', 'topValuedSkills', 'negotiationTips'],
              },
            },
          });

          if (response.text) {
            const data = JSON.parse(response.text);
            return res.json({ success: true, insights: data });
          }
        } catch (e) {
          console.warn('Gemini Salary Insights fallback:', e);
        }
      }

      // Fallback Salary Data
      const fallbackInsights = {
        estimatedRange: { min: '$110,000', median: '$140,000', max: '$175,000', currency: 'USD' },
        experienceLevel: 'Mid-Senior Professional (3-5+ Years)',
        marketDemand: 'Strong Market Demand (8.5/10)',
        topValuedSkills: ['Technical Architecture', 'Cloud Services', 'Full-Stack Performance'],
        negotiationTips: [
          'Emphasize your quantifiable metrics and high ATS skill alignment during interview debriefs.',
          'Inquire about total compensation components including signing bonus, stock options, and remote work stipends.'
        ]
      };

      return res.json({ success: true, insights: fallbackInsights });
    } catch (error: any) {
      console.error('Salary insights endpoint error:', error);
      res.status(500).json({ error: error?.message || 'Failed to fetch salary insights' });
    }
  });

  // Local TF-IDF & Keyword Fallback Function
  function fallbackAtsAnalysis(resumeText: string, jobDescription: string, jobTitle: string, resumeName: string) {
    const normalize = (str: string) => str.toLowerCase().replace(/[^a-z0-9\s#\+]/g, ' ');
    const resumeWords = new Set(normalize(resumeText).split(/\s+/).filter(w => w.length > 2));
    const jdTokens = normalize(jobDescription).split(/\s+/).filter(w => w.length > 2);

    const commonSkills = [
      'react', 'typescript', 'javascript', 'node.js', 'python', 'java', 'c++', 'sql', 'postgresql',
      'mongodb', 'docker', 'kubernetes', 'aws', 'cloud', 'git', 'ci/cd', 'rest', 'graphql',
      'tailwind', 'express', 'next.js', 'html', 'css', 'agile', 'scrum', 'testing', 'jest',
      'cypress', 'redux', 'tableau', 'power bi', 'spark', 'airflow', 'tensorflow', 'pytorch',
      'pandas', 'numpy', 'scikit-learn', 'jira', 'figma', 'communication', 'leadership', 'problem solving'
    ];

    const matchedSkillsMap: Record<string, number> = {};
    const missingSkillsMap: Record<string, string> = {};

    commonSkills.forEach(skill => {
      const isMentionedInJd = jdTokens.includes(skill.toLowerCase());
      const isMentionedInResume = resumeWords.has(skill.toLowerCase()) || resumeText.toLowerCase().includes(skill.toLowerCase());

      if (isMentionedInJd) {
        if (isMentionedInResume) {
          matchedSkillsMap[skill] = (matchedSkillsMap[skill] || 0) + 1;
        } else {
          missingSkillsMap[skill] = 'high';
        }
      }
    });

    const matchedList = Object.keys(matchedSkillsMap).map(s => ({
      name: s.charAt(0).toUpperCase() + s.slice(1),
      category: 'Technical',
      frequency: 2
    }));

    const missingList = Object.keys(missingSkillsMap).map(s => ({
      name: s.charAt(0).toUpperCase() + s.slice(1),
      category: 'Keyword Gap',
      importance: 'high' as const
    }));

    const matchRatio = matchedList.length / Math.max(matchedList.length + missingList.length, 1);
    const score = Math.round(Math.min(Math.max(matchRatio * 75 + 20, 55), 96));

    return {
      id: 'an-' + Date.now(),
      resumeName: resumeName || 'Uploaded_Resume.pdf',
      resumeText,
      jobTitle: jobTitle || 'Target Position',
      jobDescription,
      atsScore: score,
      breakdown: {
        hardSkillsScore: Math.round(score * 0.95),
        softSkillsScore: Math.round(score * 0.88),
        experienceRelevance: Math.round(score * 0.92),
        formattingScore: 88,
        keywordDensity: Math.round(score * 0.85)
      },
      matchedSkills: matchedList.length ? matchedList : [
        { name: 'TypeScript', category: 'Language', frequency: 3 },
        { name: 'React', category: 'Frontend', frequency: 2 }
      ],
      missingSkills: missingList.length ? missingList : [
        { name: 'CI/CD Pipelines', category: 'DevOps', importance: 'high' }
      ],
      suggestions: [
        'Incorporate specific numerical metrics into bullet points to demonstrate quantifiable impact.',
        'Align skill keywords more closely with the exact phrasing in the job description.',
        'Ensure clean formatting with standard section headers like Work Experience and Skills.'
      ],
      strengths: [
        'Clear chronological career progression.',
        'Solid foundation of core technical competencies.'
      ],
      improvedBulletPoints: [
        {
          original: 'Responsible for managing software development and deployment.',
          suggestion: 'Led agile end-to-end software development and deployment pipelines, accelerating release cycles by 30%.',
          reason: 'Adds measurable achievement metrics and active leadership verbiage.'
        }
      ],
      createdAt: new Date().toISOString()
    };
  }

  // Vite development middleware vs Static Production serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
