export type SectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'education'
  | 'achievements'
  | 'contact';

export interface MenuItem {
  id: SectionId;
  label: string;
  subtitle: string;
  hudCode: string;
}

export interface SkillStat {
  name: string;
  level: number; // 0-100 GTA stat bar
  category: 'Programming Languages' | 'Tools & AI Software' | 'Areas of Interest' | 'Core Strengths';
  tag: string;
}

export interface ProjectMission {
  id: string;
  codeName: string;
  title: string;
  status: 'ACTIVE MISSION' | 'COMPLETED';
  difficulty: 'STORY MISSION' | 'AI / ML';
  summary: string;
  objectives: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  boardOrUniversity: string;
  period: string;
  status: string;
  scoreOrDetail: string;
  location: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  category: 'Technical' | 'Professional';
  badge: string;
}

export const PROFILE = {
  name: 'HARSHAD KAKDE',
  shortName: 'HARSHAD',
  role: 'DEVELOPER | AIML STUDENT',
  headline: 'B.Tech AIML Student & Aspiring AI / Web Developer',
  location: 'Bhopal, Madhya Pradesh',
  email: 'harshadkakde66@gmail.com',
  githubUrl: 'https://github.com/harshadkakde',
  githubHandle: 'harshadkakde',
  linkedinUrl: 'https://www.linkedin.com/in/harshad-kakde-446b0b380',
  passportPhoto: '/images/harshad-passport.jpg',
  objective:
    'B.Tech first-year engineering student seeking opportunities to gain hands-on experience, strengthen technical skills, and contribute effectively to academic or entry-level technical projects.',
  territory: 'GROVE STREET // BHOPAL SECTOR',
  currentYear: '1st Year B.Tech (AIML)',
  expectedGraduation: '2029',
} as const;

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'home',
    label: 'START GAME',
    subtitle: 'Enter Los Santos Developer Briefing',
    hudCode: '00 // INTRO',
  },
  {
    id: 'about',
    label: 'PLAYER PROFILE',
    subtitle: 'Identity, Objective & Core Strengths',
    hudCode: '01 // BIO',
  },
  {
    id: 'skills',
    label: 'SKILL STATS',
    subtitle: 'Languages, Tools & Focus Areas',
    hudCode: '02 // STATS',
  },
  {
    id: 'projects',
    label: 'MISSIONS',
    subtitle: 'Featured Builds & AI Systems',
    hudCode: '03 // WORK',
  },
  {
    id: 'education',
    label: 'EDUCATION',
    subtitle: 'Academic Progression Timeline',
    hudCode: '04 // LORE',
  },
  {
    id: 'achievements',
    label: 'ACHIEVEMENTS',
    subtitle: 'Certifications & Verified Credentials',
    hudCode: '05 // BADGES',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    subtitle: 'Direct Comms, GitHub & LinkedIn',
    hudCode: '06 // COMMS',
  },
];

export const SKILL_STATS: SkillStat[] = [
  // Programming Languages
  { name: 'Python', level: 84, category: 'Programming Languages', tag: 'CS50P Certified' },
  { name: 'C', level: 78, category: 'Programming Languages', tag: 'Systems & Logic' },
  { name: 'C++', level: 76, category: 'Programming Languages', tag: 'OOP & Problem Solving' },

  // Tools & Software
  { name: 'Claude', level: 86, category: 'Tools & AI Software', tag: 'AI Workflow' },
  { name: 'MS Office', level: 82, category: 'Tools & AI Software', tag: 'Docs & Presentations' },

  // Areas of Interest
  { name: 'Artificial Intelligence (AI)', level: 88, category: 'Areas of Interest', tag: 'B.Tech AIML' },
  { name: 'Web Development', level: 80, category: 'Areas of Interest', tag: 'Frontend & Apps' },
  { name: 'Cloud Computing', level: 72, category: 'Areas of Interest', tag: 'Infrastructure' },

  // Core Strengths
  { name: 'Problem-Solving', level: 88, category: 'Core Strengths', tag: 'Analytical' },
  { name: 'Communication', level: 85, category: 'Core Strengths', tag: 'Presentations' },
  { name: 'Teamwork', level: 86, category: 'Core Strengths', tag: 'Collaborative' },
  { name: 'Adaptability', level: 87, category: 'Core Strengths', tag: 'Fast Learner' },
  { name: 'Time Management', level: 84, category: 'Core Strengths', tag: 'Execution' },
];

export const PROJECTS: ProjectMission[] = [
  {
    id: 'grievance-iq',
    codeName: 'MISSION 01 // GRIEVANCE IQ',
    title: 'Grievance IQ — AI Powered Root Cause Intelligence & Repeat Complaint Prevention',
    status: 'ACTIVE MISSION',
    difficulty: 'AI / ML',
    summary:
      'An AI-powered intelligence concept and project focused on identifying root causes behind recurring grievances and preventing repeat complaints through structured pattern analysis.',
    objectives: [
      'Analyze incoming complaint patterns to surface underlying root causes rather than surface symptoms.',
      'Flag repeat complaint clusters early to support faster resolution and preventive action.',
      'Combine AI-driven reasoning with structured reporting for clear decision-making.',
    ],
    technologies: ['Python', 'AI / ML', 'Root Cause Analysis', 'Claude'],
    githubUrl: 'https://github.com/harshadkakde',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'btech-aiml',
    degree: 'Bachelor of Technology (B.Tech) — AIML',
    institution: 'Bansal Institute Of Science & Technology, Bhopal',
    boardOrUniversity: 'RGPV University',
    period: '2025 – 2029 (Expected)',
    status: 'CURRENT // 1ST YEAR',
    scoreOrDetail: 'Specialization in Artificial Intelligence & Machine Learning',
    location: 'Bhopal, Madhya Pradesh',
  },
  {
    id: 'class-12',
    degree: 'Class 12 (Higher Secondary)',
    institution: 'Queen Mary Higher Secondary School',
    boardOrUniversity: 'MP Board',
    period: 'Completed 2025',
    status: 'COMPLETED',
    scoreOrDetail: 'Percentage: 73.00%',
    location: 'Madhya Pradesh',
  },
  {
    id: 'class-10',
    degree: 'Class 10 (Secondary)',
    institution: 'Bhansali Vidhya Mandir Public School',
    boardOrUniversity: 'CBSE',
    period: 'Completed 2023',
    status: 'COMPLETED',
    scoreOrDetail: 'Percentage: 81.00%',
    location: 'India',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cs50-python',
    title: 'CS50 Introduction to Python',
    issuer: 'Harvard University',
    category: 'Technical',
    badge: 'HARVARD CS50P',
  },
  {
    id: 'saylor-decision',
    title: 'Decision Making',
    issuer: 'Saylor Academy',
    category: 'Professional',
    badge: 'SAYLOR ACADEMY',
  },
  {
    id: 'saylor-presentations',
    title: 'Preparing & Delivering Presentations',
    issuer: 'Saylor Academy',
    category: 'Professional',
    badge: 'SAYLOR ACADEMY',
  },
  {
    id: 'saylor-interviewing',
    title: 'Interviewing Skills',
    issuer: 'Saylor Academy',
    category: 'Professional',
    badge: 'SAYLOR ACADEMY',
  },
  {
    id: 'saylor-resume',
    title: 'Resume Writing',
    issuer: 'Saylor Academy',
    category: 'Professional',
    badge: 'SAYLOR ACADEMY',
  },
];
