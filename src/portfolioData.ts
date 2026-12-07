// ============================================================
// EDIT ALL YOUR PERSONAL DETAILS IN THIS SINGLE FILE
// ============================================================

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string | null;
  imageAlt: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
  icon: 'code' | 'laptop';
  certificateLabel: string;
  certificateUrl: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  icon: 'trophy' | 'certificate';
  certificateUrl: string;
}

export interface SkillMetric {
  name: string;
  level: number;
}

// 1. BASIC PROFILE, ROLES & SUMMARY
const ASSET_BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  brandName: 'NITHISH.G',
  fullName: 'Nithish G',
  tagline: 'Software Developer • Full-Stack Developer • Python Developer • Data Analyst',
  photo: `${ASSET_BASE}assets/aistudio/Mypic.jpeg`,
  resume: `${ASSET_BASE}assets/aistudio/Nithish G_Resume_SD.pdf`,
  summary: [
    "I'm Nithish G, a B.Tech Information Technology student at St. Joseph's College of Engineering, Chennai, with a strong interest in Software Development, Artificial Intelligence, and Data Science.",
    'I have hands-on experience with Python, Java, SQL, Flask, JavaScript, React.js, and MySQL through internships and academic projects. I have developed an AI-powered Smart Agricultural System and am currently developing MemoMind, an AI-powered Personal Memory Assistant.',
    'I enjoy solving problems, building practical applications, and exploring emerging technologies. I am passionate about continuously improving my technical skills and contributing to innovative software solutions.',
  ],
};

export const HERO_ROLES = [
  'Software Developer',
  'Full-Stack Developer',
  'Python Developer',
  'Data Analyst',
];

// 2. EDUCATION & STATS
export const EDUCATION_LIST = [
  {
    degree: 'Bachelor of Technology',
    field: 'Information Technology',
    institution: "St. Joseph's College of Engineering, Chennai",
    period: '2023 - Present',
    grade: 'CGPA: 7.58',
    icon: 'graduation' as const,
  },
  {
    degree: 'Higher Secondary',
    field: 'Computer Science',
    institution: 'Brindhavan Higher Secondary School, Pattukkottai',
    period: '2022 - 2023',
    grade: 'Percentage: 61.33%',
    icon: 'school' as const,
  },
];

export const STATS_LIST = [
  { value: '1000+', label: 'Problem Solving' },
  { value: '2', label: 'Internships' },
  { value: '3', label: 'Projects' },
  { value: '5+', label: 'Certifications' },
];

// 3. EXPERIENCE (Ordered newest first)
export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'united',
    role: 'Product Development Intern',
    company: 'United Techno, Chennai',
    period: 'Jan - Feb 2026',
    description:
      'Completed a 1-month intensive internship collaborating with the product development team, gaining practical experience with Python, Python libraries, and SQL.',
    tags: ['Python', 'SQL', 'Python Libraries'],
    icon: 'laptop',
    certificateLabel: 'Product Development Intern Certificate (United Techno)',
    certificateUrl:
      'https://drive.google.com/file/d/1PK6hxbsREfBeAtAzD9VuG8nL4ydnHYua/view?usp=drive_link',
  },
  {
    id: 'sivasethu',
    role: 'Full Stack Web Development Intern',
    company: 'Sivasethu Infotech Pvt. Ltd., Trichy',
    period: 'June 2025',
    description:
      'Completed a 1-month intensive internship focusing on full-stack web development with hands-on experience in modern web technologies.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    icon: 'code',
    certificateLabel: 'Full Stack Internship Certificate (Sivasethu Infotech)',
    certificateUrl:
      'https://drive.google.com/file/d/1kq3bpwu0u2gYMtiXt1o38gN092ZseEaW/view?usp=drive_link',
  },
];

// 4. TECHNICAL SKILLS
export const FRONTEND_SKILLS: SkillMetric[] = [
  { name: 'HTML5', level: 93 },
  { name: 'CSS3', level: 85 },
  { name: 'JavaScript', level: 72 },
  { name: 'Bootstrap', level: 80 },
];

export const BACKEND_SKILLS: SkillMetric[] = [
  { name: 'Python', level: 85 },
  { name: 'Java', level: 72 },
  { name: 'SQL', level: 80 },
];

export const TOOLS_LIST = [
  'Git / GitHub',
  'VS Code',
  'Figma',
  'Tableau',
  'PowerBI',
  'Jupyter',
  'Claude',
  'MySQL Workbench',
];

export const FRONTEND_EXTRA_SKILLS = ['React.js', 'React Native', 'Expo', 'Expo Go'];
export const BACKEND_EXTRA_SKILLS = [
  'Flask', 'Node.js', 'Express.js', 'REST APIs', 'JSON', 'Agile / SDLC',
  'MySQL', 'SQLite', 'MongoDB', 'DBMS / RDBMS',
];
export const DATA_AND_CORE_SKILLS = [
  'Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'RAG', 'Scikit-learn',
  'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'OOP', 'Data Structures',
  'Operating Systems', 'Problem Solving',
];

// 5. FEATURED PROJECTS
export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture Management System',
    description:
      'An AI-powered farming assistant providing crop recommendations, disease detection, market prices, and weather updates in English and Tamil.',
    image: `${ASSET_BASE}assets/aistudio/agri.jpg`,
    imageAlt: 'Smart Agriculture Management System',
    tags: ['HTML5', 'CSS3', 'JS', 'Python', 'Flask'],
    githubUrl: 'https://github.com/NithishG04/Smart_Agri_AI',
    highlights: [
      'AI-driven crop recommendation & plant disease detection workflow',
      'Live market price tracking and localized weather updates',
      'Bilingual interface support in English and Tamil',
    ],
  },
  {
    id: 'ktm-showcase',
    title: 'KTM Bike Showcase',
    description:
      'Modern responsive website showcasing various KTM bike models with detailed specifications and smooth interactive layout.',
    image: `${ASSET_BASE}assets/aistudio/ktm.png`,
    imageAlt: 'KTM Bike Showcase',
    tags: ['HTML', 'CSS', 'JS', 'Responsive'],
    liveUrl: 'https://nithishg04.github.io/KTMBikeShowcase/',
    githubUrl: 'https://github.com/NithishG04/KTMBikeShowcase',
    highlights: [
      'Responsive multi-device product showcase for KTM models',
      'Detailed engine, mileage, and performance specifications',
      'Interactive model browsing built with vanilla JavaScript',
    ],
  },
  {
    id: 'memomind',
    title: 'MemoMind',
    description:
      'Your AI-powered personal memory assistant designed to record, remember, and retrieve notes, ideas, and daily context effortlessly.',
    image: `${ASSET_BASE}assets/aistudio/MemoMind.png`,
    imageAlt: 'MemoMind project preview',
    tags: ['AI Assistant', 'Record', 'Remember', 'Retrieve'],
    githubUrl: 'https://github.com/NithishG04/MemomMind',
    highlights: [
      'Record — Capture voice notes, quick memos, and important reminders',
      'Remember — Organize personal context into structured, searchable memories',
      'Retrieve — Instant AI-assisted recall when you need information fast',
    ],
  },
];

// 6. ACHIEVEMENTS & CERTIFICATIONS
export const ACHIEVEMENTS_LIST: AchievementItem[] = [
  {
    id: 'frankenstein',
    title: '3rd Place - Frankenstein Event',
    issuer: 'CIT College Symposium (2025)',
    description: 'Awarded for innovative UI/UX design prototype using Figma.',
    icon: 'trophy',
    certificateUrl:
      'https://drive.google.com/file/d/1MwrPMwr6sojka73-Rsge9oVFUmIc8w5E/view?usp=drive_link',
  },
  {
    id: 'java',
    title: 'Introduction to Java',
    issuer: 'Sololearn',
    description: 'Comprehensive Java programming course.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/10w8V4zawQlavW7zzemx2WP3FVBGDemgr/view?usp=drive_link',
  },
  {
    id: 'wipro-db',
    title: 'Database Solutions Expert',
    issuer: 'Wipro TalentNext (July - Oct 2026)',
    description:
      'Completed the Digital Skills Readiness Program course on Database Solutions Expert.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1eRTAemrs3NFxj3-3iVN_dWvXmP6kBRu2/view?usp=sharing',
  },
  {
    id: 'web',
    title: 'HTML, JavaScript, CSS',
    issuer: 'Infosys',
    description: 'Web development fundamentals.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1HuzmD74FaCX4vhVvRVneCHl6pOFGr4yn/view?usp=drive_link',
  },
  {
    id: 'python',
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    description: 'Advanced Python for data analysis.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1f-XC6vjvy1qWd_oBin8vKu1Uof1h-OCm/view?usp=drive_link',
  },
  {
    id: 'ai',
    title: 'AI Foundations',
    issuer: 'Oracle',
    description: 'Fundamentals of AI and ML concepts.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1EGchoxV0F-9rvEW2EM6_7cIs4HFSVCQv/view?usp=drive_link',
  },
  {
    id: 'sql',
    title: 'Introduction to SQL',
    issuer: 'Sololearn',
    description: 'Understand basic concepts of SQL.',
    icon: 'certificate',
    certificateUrl:
      'https://drive.google.com/file/d/1vDBYMfOEJr851jq8-ghabYPWCx6aw7rA/view?usp=drive_link',
  },
];

// 7. CONTACT DETAILS
export const CONTACT_INFO = {
  phone: '+91 9342518921',
  email: 'nithishg1062k@gmail.com',
  formRecipient: 'gnithish451@gmail.com',
  location: 'Chennai, India',
  github: 'https://github.com/NithishG04',
  linkedin: 'https://linkedin.com/in/nithish-g04/',
};
