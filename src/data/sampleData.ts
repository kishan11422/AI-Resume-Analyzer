import { AnalysisResult, User } from '../types';

export const SAMPLE_RESUMES = [
  {
    id: 'sample-1',
    title: 'Senior Software Engineer (Full Stack)',
    category: 'Engineering',
    filename: 'Alex_Dev_Resume.pdf',
    text: `ALEX MORGAN
Senior Full Stack Engineer | San Francisco, CA | alex@example.com | github.com/alexdev

SUMMARY
Versatile Software Engineer with 6+ years of experience architecting scalable React, Node.js, and TypeScript applications. Proven track record of improving site performance by 40% and deploying microservices on AWS/Docker.

WORK EXPERIENCE
Senior Frontend Developer | TechCorp Inc. (2022 - Present)
- Led a team of 5 engineers building cloud-native web applications using React 18, Next.js, TypeScript, and Tailwind CSS.
- Optimized REST and GraphQL API queries, reducing page load latency by 35% and boosting Lighthouse SEO scores to 98+.
- Implemented CI/CD pipelines with GitHub Actions, Docker, and AWS ECS for continuous automated deployment.

Software Engineer | Innovate Solutions (2019 - 2022)
- Built responsive user interfaces and backend services with Node.js, Express, PostgreSQL, and Redis.
- Authored automated unit and integration test suites using Jest and Cypress, achieving 90% code coverage.
- Collaborated with UX designers and product managers to deliver 12 major feature releases on schedule.

SKILLS
Programming: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
Frameworks & Libraries: React, Node.js, Express.js, Next.js, Tailwind CSS, Redux Toolkit
Databases & Cloud: PostgreSQL, MongoDB, Redis, AWS (S3, ECS, Lambda), Docker, Git, CI/CD

EDUCATION
B.S. in Computer Science | University of California, Berkeley (2015 - 2019)`
  },
  {
    id: 'sample-2',
    title: 'Data Scientist & ML Engineer',
    category: 'Data Science',
    filename: 'Elena_Data_Science_Resume.pdf',
    text: `ELENA ROSTOVA
Data Scientist & Machine Learning Specialist | Boston, MA | elena@example.com

SUMMARY
Results-driven Data Scientist with 4 years of experience delivering predictive models, NLP algorithms, and data pipelines. Proficient in Python, TensorFlow, PyTorch, and SQL to transform complex datasets into actionable business insight.

EXPERIENCE
Machine Learning Engineer | Analytics Pro (2022 - Present)
- Fine-tuned BERT and LLM models for text classification and sentiment analysis, reaching 94% F1 accuracy.
- Built automated ETL data pipelines with PySpark and Airflow processing over 10GB of daily customer logs.
- Deployed ML inference APIs using FastAPI and Docker, reducing prediction latency from 250ms to 45ms.

Data Analyst | Finance Global (2020 - 2022)
- Created interactive dashboards in Tableau and Power BI for C-suite executive reporting.
- Executed hypothesis testing and A/B experiments that optimized customer retention strategies by 18%.

SKILLS
Machine Learning: Python, Scikit-learn, TensorFlow, PyTorch, Pandas, NumPy, NLP, LLMs
Data Engineering: SQL, PySpark, Airflow, PostgreSQL, Snowflake, Docker
Visualization & Tools: Tableau, Matplotlib, Seaborn, Git, Jupyter, AWS SageMaker

EDUCATION
M.S. in Data Science | MIT (2018 - 2020)`
  },
  {
    id: 'sample-3',
    title: 'Technical Product Manager',
    category: 'Product',
    filename: 'Jordan_Product_Resume.pdf',
    text: `JORDAN LEE
Technical Product Manager | New York, NY | jordan@example.com

SUMMARY
Product Leader with 5+ years driving SaaS product roadmaps, user research, and cross-functional agile development teams. Skilled at translating complex enterprise tech into user-friendly experiences.

EXPERIENCE
Senior Product Manager | CloudScale Software (2021 - Present)
- Defined product vision and strategy for enterprise SaaS analytics platform generating $12M ARR.
- Conducted user interviews and user testing sessions with 50+ enterprise clients to prioritize roadmap features.
- Partnered with engineering and design teams using Scrum/Agile, increasing feature delivery speed by 25%.

Product Associate | TechGrowth App (2019 - 2021)
- Managed backlog prioritization, user story writing, and sprint planning in Jira.
- Led data analytics tracking in Mixpanel and Google Analytics to optimize onboarding funnel conversion by 22%.

SKILLS
Product Strategy: Roadmap Planning, Agile/Scrum, User Research, Wireframing, A/B Testing
Tools & Analytics: Jira, Confluence, Figma, Mixpanel, Amplitude, SQL, Google Analytics

EDUCATION
B.A. in Business & Computer Science | NYU Stern (2015 - 2019)`
  }
];

export const SAMPLE_JOB_DESCRIPTIONS = [
  {
    id: 'jd-1',
    title: 'Senior Full Stack Engineer',
    company: 'NextGen Cloud Systems',
    description: `We are looking for a Senior Full Stack Engineer to build next-generation web applications.

Key Responsibilities:
- Design and implement scalable frontend applications using React, TypeScript, and Tailwind CSS.
- Architect robust serverless and RESTful APIs with Node.js and Express.
- Manage relational and NoSQL databases like PostgreSQL and Redis.
- Collaborate with DevOps engineers on Docker containerization and AWS infrastructure.
- Write unit, integration, and E2E tests using Jest or Cypress.

Required Skills & Qualifications:
- 5+ years of software development experience in React, TypeScript, Node.js.
- Strong knowledge of database design (SQL/PostgreSQL) and caching strategies (Redis).
- Hands-on experience with Cloud services (AWS Lambda, S3, ECS) and Docker containerization.
- Experience with CI/CD tools (GitHub Actions, Jenkins).
- Excellent communication skills and Agile team experience.`
  },
  {
    id: 'jd-2',
    title: 'Machine Learning & NLP Engineer',
    company: 'AI Vanguard Labs',
    description: `Seeking an experienced ML Engineer specializing in Natural Language Processing and LLMs.

Key Responsibilities:
- Train and fine-tune machine learning models using PyTorch, TensorFlow, and HuggingFace.
- Build scalable Python data pipelines with Scikit-learn, Pandas, and PySpark.
- Deploy low-latency inference services using FastAPI, Docker, and Kubernetes.
- Perform feature engineering, model optimization, and data validation.

Qualifications:
- Degree in Computer Science, Data Science, or related field.
- Expert proficiency in Python, Scikit-learn, PyTorch, SQL, Pandas.
- Proven track record deploying AI/ML models into production environments.
- Experience with NLP, Vector Databases, and LLM fine-tuning.`
  }
];

export const INITIAL_DEMO_USERS: User[] = [
  {
    id: 'u-1',
    username: 'candidate_pro',
    email: 'candidate@example.com',
    phone: '+1 (555) 234-5678',
    role: 'user',
    techStack: 'React, Node.js, TypeScript, Python, PostgreSQL, AWS',
    createdAt: '2026-06-15T10:00:00Z',
    education: {
      tenth: {
        schoolName: 'St. Mary High School',
        board: 'CBSE',
        percentage: '94.5%',
        passingYear: '2013',
      },
      twelfth: {
        collegeName: 'Narayana Junior College',
        stream: 'MPC (Maths, Physics, Chemistry)',
        percentage: '96.2%',
        passingYear: '2015',
      },
      ug: {
        university: 'University of California, Berkeley',
        degree: 'B.S. Computer Science',
        major: 'Software Engineering & AI',
        cgpa: '3.85 / 4.0',
        graduationYear: '2019',
      },
      pg: {
        university: 'Stanford Online',
        degree: 'Executive Certificate',
        major: 'Cloud Systems Architecture',
        cgpa: '4.0 / 4.0',
        graduationYear: '2021',
      },
    },
  },
  {
    id: 'u-admin',
    username: 'admin_user',
    email: 'admin@example.com',
    phone: '+1 (555) 987-6543',
    role: 'admin',
    techStack: 'System Administration, Cloud Security, Database Management',
    createdAt: '2026-05-01T08:00:00Z',
    education: {
      tenth: {
        schoolName: 'Central Academy',
        board: 'ICSE',
        percentage: '92.0%',
        passingYear: '2010',
      },
      twelfth: {
        collegeName: 'St. Xavier College',
        stream: 'Science',
        percentage: '91.8%',
        passingYear: '2012',
      },
      ug: {
        university: 'MIT',
        degree: 'B.S. Information Technology',
        major: 'Cybersecurity & Infrastructure',
        cgpa: '3.90 / 4.0',
        graduationYear: '2016',
      },
    },
  }
];

export const INITIAL_DEMO_ANALYSES: AnalysisResult[] = [
  {
    id: 'an-101',
    userId: 'u-1',
    resumeName: 'Alex_Dev_Resume.pdf',
    resumeText: SAMPLE_RESUMES[0].text,
    jobTitle: 'Senior Full Stack Engineer',
    jobDescription: SAMPLE_JOB_DESCRIPTIONS[0].description,
    atsScore: 88,
    breakdown: {
      hardSkillsScore: 92,
      softSkillsScore: 85,
      experienceRelevance: 90,
      formattingScore: 88,
      keywordDensity: 84
    },
    matchedSkills: [
      { name: 'TypeScript', category: 'Programming Language', frequency: 3 },
      { name: 'React', category: 'Frontend Framework', frequency: 3 },
      { name: 'Node.js', category: 'Backend Framework', frequency: 2 },
      { name: 'PostgreSQL', category: 'Database', frequency: 2 },
      { name: 'Docker', category: 'DevOps', frequency: 2 },
      { name: 'AWS', category: 'Cloud', frequency: 2 },
      { name: 'Tailwind CSS', category: 'Frontend', frequency: 2 }
    ],
    missingSkills: [
      { name: 'GraphQL', category: 'API Design', importance: 'medium' },
      { name: 'Kubernetes', category: 'Container Orchestration', importance: 'low' },
      { name: 'Jest/Cypress', category: 'Testing Framework', importance: 'high' }
    ],
    suggestions: [
      'Quantify testing accomplishments by explicitly stating unit test coverage metrics in your experience section.',
      'Add a dedicated section for CI/CD automation tools like GitHub Actions or Jenkins.',
      'Highlight GraphQL experience more prominently if you have built GraphQL endpoints.'
    ],
    strengths: [
      'Strong keyword density for modern frontend frameworks (React, Next.js, TypeScript).',
      'Clear quantifiable impact metrics (40% performance improvement, 35% latency reduction).',
      'Clean experience section with reverse chronological layout.'
    ],
    improvedBulletPoints: [
      {
        original: 'Built responsive user interfaces and backend services with Node.js and Express.',
        suggestion: 'Architected high-throughput RESTful microservices with Node.js, Express, and PostgreSQL, reducing query latency by 25%.',
        reason: 'Includes actionable metrics and specifies high-level architectural responsibility.'
      }
    ],
    createdAt: '2026-07-26T14:30:00Z'
  },
  {
    id: 'an-102',
    userId: 'u-1',
    resumeName: 'Elena_Data_Science_Resume.pdf',
    resumeText: SAMPLE_RESUMES[1].text,
    jobTitle: 'Machine Learning & NLP Engineer',
    jobDescription: SAMPLE_JOB_DESCRIPTIONS[1].description,
    atsScore: 82,
    breakdown: {
      hardSkillsScore: 88,
      softSkillsScore: 80,
      experienceRelevance: 84,
      formattingScore: 82,
      keywordDensity: 78
    },
    matchedSkills: [
      { name: 'Python', category: 'Language', frequency: 4 },
      { name: 'PyTorch', category: 'Framework', frequency: 2 },
      { name: 'Scikit-learn', category: 'ML Library', frequency: 2 },
      { name: 'FastAPI', category: 'Backend', frequency: 1 },
      { name: 'SQL', category: 'Database', frequency: 2 },
      { name: 'Pandas', category: 'Data Analysis', frequency: 2 }
    ],
    missingSkills: [
      { name: 'Vector Databases (Chroma/Pinecone)', category: 'AI Tools', importance: 'high' },
      { name: 'Kubernetes', category: 'Deployment', importance: 'medium' },
      { name: 'HuggingFace', category: 'NLP Models', importance: 'medium' }
    ],
    suggestions: [
      'Emphasize LLM fine-tuning techniques and vector database experience.',
      'Highlight model deployment pipelines in Cloud environments.'
    ],
    strengths: [
      'Excellent match for core Python ML libraries.',
      'Strong metrics detailing model F1 score and latency improvements.'
    ],
    improvedBulletPoints: [
      {
        original: 'Fine-tuned BERT models for text classification.',
        suggestion: 'Fine-tuned state-of-the-art BERT & LLM models for multi-class NLP classification, reaching 94% F1 precision.',
        reason: 'Adds context regarding precision and scale.'
      }
    ],
    createdAt: '2026-07-25T09:15:00Z'
  }
];
