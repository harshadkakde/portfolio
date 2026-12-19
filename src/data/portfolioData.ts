export type UniverseSection =
  | 'hero'
  | 'profiles'
  | 'about'
  | 'skills'
  | 'projects'
  | 'journey'
  | 'contact';

export interface ProfileCardItem {
  id: 'aiml' | 'software' | 'creative';
  title: string;
  tagline: string;
  description: string;
  targetSection: UniverseSection;
  accentFrom: string;
  accentTo: string;
  glowColor: string;
  badge: string;
}

export interface SkillNode {
  name: string;
  category: 'Programming' | 'AI & ML' | 'Development' | 'Tools';
  detail: string;
  accent: 'violet' | 'crimson' | 'gold';
}

export interface FeaturedProject {
  id: string;
  episode: string;
  title: string;
  subtitle: string;
  problemSolved: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  accent: 'crimson' | 'violet' | 'gold';
}

export interface JourneyMilestone {
  id: string;
  year: string;
  tag: string;
  title: string;
  organization: string;
  description: string;
  type: 'education' | 'certification' | 'project';
}

export const PROFILE = {
  name: 'Harshad Kakde',
  upperName: 'HARSHAD KAKDE',
  role: 'AIML Engineering Student | Aspiring AI Engineer | Developer',
  heroTagline: 'Building Intelligence. Creating Impact.',
  heroSubtitle: 'AI/ML Engineer in Progress',
  location: 'Bhopal, India',
  email: 'harshadkakde66@gmail.com',
  githubUrl: 'https://github.com/harshadkakde',
  githubHandle: 'harshadkakde',
  linkedinUrl: 'https://www.linkedin.com/in/harshad-kakde-446b0b380',
  photo: '/assets/harshad-suit.jpg',
  story:
    'I am an engineering student exploring how intelligence, technology, and creativity can solve real-world problems. Currently pursuing B.Tech in Artificial Intelligence & Machine Learning at Bansal Institute Of Science & Technology (RGPV University, Bhopal).',
  strengths: [
    'Problem-Solving',
    'Communication',
    'Teamwork',
    'Adaptability',
    'Time Management',
  ],
} as const;

export const NETFLIX_PROFILES: ProfileCardItem[] = [
  {
    id: 'aiml',
    title: 'AI & MACHINE LEARNING',
    tagline: 'Root Cause Intelligence & Neural Logic',
    description:
      'Exploring Artificial Intelligence, Machine Learning, Python workflows, and intelligent problem solving.',
    targetSection: 'skills',
    accentFrom: '#e11d48',
    accentTo: '#7c3aed',
    glowColor: 'rgba(225, 29, 72, 0.45)',
    badge: 'PROFILE 01',
  },
  {
    id: 'software',
    title: 'SOFTWARE ENGINEERING',
    tagline: 'Python, C++ & Full-Stack Systems',
    description:
      'Building structured software with C++, Python, Web Development, Git, and GitHub.',
    targetSection: 'projects',
    accentFrom: '#8b5cf6',
    accentTo: '#3b82f6',
    glowColor: 'rgba(139, 92, 246, 0.45)',
    badge: 'PROFILE 02',
  },
  {
    id: 'creative',
    title: 'CREATIVE TECHNOLOGY',
    tagline: '3D WebGL & Cinematic Interfaces',
    description:
      'Combining engineering discipline with interactive 3D motion, lighting, and digital storytelling.',
    targetSection: 'about',
    accentFrom: '#f59e0b',
    accentTo: '#e11d48',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    badge: 'PROFILE 03',
  },
];

export const SKILL_CONSTELLATION: SkillNode[] = [
  // Programming
  { name: 'Python', category: 'Programming', detail: 'Harvard CS50P Certified', accent: 'violet' },
  { name: 'C++', category: 'Programming', detail: 'OOP & Problem Solving', accent: 'crimson' },
  { name: 'C', category: 'Programming', detail: 'Core Systems & Logic', accent: 'gold' },

  // AI & ML
  { name: 'Artificial Intelligence', category: 'AI & ML', detail: 'B.Tech AIML Track', accent: 'crimson' },
  { name: 'Machine Learning', category: 'AI & ML', detail: 'Foundations & Pattern Analysis', accent: 'violet' },

  // Development
  { name: 'Web Development', category: 'Development', detail: 'React, TypeScript & Modern UI', accent: 'violet' },
  { name: 'Git', category: 'Development', detail: 'Version Control', accent: 'gold' },
  { name: 'GitHub', category: 'Development', detail: '@harshadkakde', accent: 'crimson' },

  // Tools
  { name: 'VS Code', category: 'Tools', detail: 'Primary IDE', accent: 'violet' },
  { name: 'Claude', category: 'Tools', detail: 'AI-Assisted Engineering', accent: 'gold' },
  { name: 'MS Office', category: 'Tools', detail: 'Documentation & Presentations', accent: 'crimson' },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'grievance-iq',
    episode: 'FEATURED PRODUCTION // 01',
    title: 'Grievance IQ',
    subtitle: 'AI Powered Root Cause Intelligence & Repeat Complaint Prevention',
    problemSolved:
      'Organizations often resolve individual complaints superficially without detecting recurring systemic issues. Grievance IQ focuses on identifying root causes behind repeat grievances to enable preventive action.',
    highlights: [
      'Structured pattern analysis to surface underlying root causes rather than surface symptoms.',
      'Early detection of repeat complaint clusters to support faster resolution.',
      'AI-assisted reasoning paired with clear reporting for decision-makers.',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Root Cause Analysis', 'Claude'],
    githubUrl: 'https://github.com/harshadkakde',
    accent: 'crimson',
  },
  {
    id: 'cinematic-portfolio',
    episode: 'FEATURED PRODUCTION // 02',
    title: '3D Cinematic Developer Universe',
    subtitle: 'Interactive WebGL & Motion-Driven Portfolio Architecture',
    problemSolved:
      'Traditional static resumes fail to communicate technical craft and creative direction. This interactive 3D web experience presents projects, skills, and milestones in an immersive, responsive interface.',
    highlights: [
      'Real-time Three.js WebGL particle universe with mouse-responsive cinematic lighting.',
      '3D perspective-tilted profile cards, skill constellation, and scroll-triggered timeline.',
      'Deployed with continuous integration on GitHub and Vercel.',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/harshadkakde/portfolio',
    liveUrl: 'https://portfolio-campusmate4.vercel.app',
    accent: 'violet',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'btech',
    year: '2025 – 2029',
    tag: 'CURRENT CHAPTER',
    title: 'B.Tech in Artificial Intelligence & Machine Learning',
    organization: 'Bansal Institute Of Science & Technology, Bhopal (RGPV University)',
    description:
      '1st Year AIML undergraduate building foundations in Python, C++, AI/ML, and modern web engineering.',
    type: 'education',
  },
  {
    id: 'cs50p',
    year: 'CERTIFIED',
    tag: 'HARVARD UNIVERSITY',
    title: 'CS50 Introduction to Python',
    organization: 'Harvard University (CS50P)',
    description:
      'Completed Harvard’s CS50P curriculum covering Pythonic problem-solving, functions, libraries, unit tests, and OOP.',
    type: 'certification',
  },
  {
    id: 'grievance-milestone',
    year: 'PROJECT',
    tag: 'AI / ML',
    title: 'Grievance IQ — Root Cause Intelligence',
    organization: 'Personal AI Project',
    description:
      'Designed an AI-powered approach for root cause intelligence and repeat complaint prevention.',
    type: 'project',
  },
  {
    id: 'saylor',
    year: 'CERTIFIED',
    tag: 'SAYLOR ACADEMY',
    title: 'Professional & Communication Credentials',
    organization: 'Saylor Academy',
    description:
      'Earned certifications in Decision Making, Preparing & Delivering Presentations, Interviewing Skills, and Resume Writing.',
    type: 'certification',
  },
  {
    id: 'class-12',
    year: '2025',
    tag: 'HIGHER SECONDARY',
    title: 'Class 12 — MP Board (73.00%)',
    organization: 'Queen Mary Higher Secondary School',
    description: 'Completed Higher Secondary education before entering B.Tech AIML.',
    type: 'education',
  },
  {
    id: 'class-10',
    year: '2023',
    tag: 'SECONDARY',
    title: 'Class 10 — CBSE (81.00%)',
    organization: 'Bhansali Vidhya Mandir Public School',
    description: 'Completed Secondary education with 81.00% under CBSE.',
    type: 'education',
  },
];
