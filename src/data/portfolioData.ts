export type UniverseSection =
  | 'hero'
  | 'profiles'
  | 'about'
  | 'skills'
  | 'projects'
  | 'journey'
  | 'achievements'
  | 'contact';

export type ViewerProfileId =
  | 'developer'
  | 'ai-explorer'
  | 'recruiter'
  | 'curious-visitor'
  | 'my-universe';

export interface ViewerProfile {
  id: ViewerProfileId;
  name: string;
  tagline: string;
  description: string;
  heroBadge: string;
  heroFocusNote: string;
  primaryTarget: UniverseSection;
  rowOrder: string[];
  sectionOrder: Array<'about' | 'projects' | 'skills' | 'achievements' | 'journey'>;
}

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
      'Organizations often resolve individual complaints superficially without detecting recurring systemic issues. Grievance IQ identifies recurring complaints, uncovers root causes, and helps prevent repeat issues.',
    highlights: [
      'Structured pattern analysis to surface underlying root causes rather than surface symptoms.',
      'Early detection of repeat complaint clusters to support faster preventive action.',
      'AI-assisted reasoning paired with clear reporting for decision-makers.',
    ],
    technologies: ['Python', 'Artificial Intelligence', 'Root Cause Analysis', 'Claude'],
    githubUrl: 'https://github.com/harshadkakde/grievance-iq',
    accent: 'crimson',
  },
  {
    id: 'bist-campus-connect',
    episode: 'FEATURED PRODUCTION // 02',
    title: 'BIST Campus Connect',
    subtitle: 'Unified Digital Campus Companion for BIST Students',
    problemSolved:
      'Students often struggle to find scattered campus notices, academic resources, and college updates in one place. BIST Campus Connect centralizes essential student workflows in a fast, accessible web app.',
    highlights: [
      'Built specifically for Bansal Institute of Science & Technology (BIST), Bhopal students.',
      'TypeScript-powered responsive interface optimized for both desktop and mobile devices.',
      'Deployed live on Vercel for instant campus-wide accessibility.',
    ],
    technologies: ['TypeScript', 'React', 'Web Development', 'Vercel'],
    githubUrl: 'https://github.com/harshadkakde/college_app',
    liveUrl: 'https://bist-college-campus-connect-campusmate4.vercel.app',
    accent: 'gold',
  },
  {
    id: 'cinematic-portfolio',
    episode: 'FEATURED PRODUCTION // 03',
    title: '3D Cinematic Developer Universe',
    subtitle: 'Interactive WebGL & Motion-Driven Portfolio Architecture',
    problemSolved:
      'Traditional static resumes fail to communicate technical craft and creative direction. This interactive 3D web experience presents projects, skills, and milestones in an immersive, responsive interface.',
    highlights: [
      'Real-time Three.js WebGL particle universe with mouse-responsive cinematic lighting.',
      '3D perspective-tilted profile cards, neural skill constellation, and scroll-triggered timeline.',
      'Deployed with continuous integration on GitHub and Vercel.',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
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

export type CertificateCategory =
  | 'All Certificates'
  | 'Technical Events'
  | 'Workshops'
  | 'Professional Skills'
  | 'Learning & Development';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: Exclude<CertificateCategory, 'All Certificates'>;
  subtitle: string;
  date: string;
  credentialId?: string;
  details: string;
  pdfUrl: string;
  downloadName: string;
  accent: 'violet' | 'crimson' | 'gold' | 'cyan';
}

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  'All Certificates',
  'Technical Events',
  'Workshops',
  'Professional Skills',
  'Learning & Development',
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'hackerrank-tech-escape-room',
    title: 'Certificate of Participation',
    issuer: 'HackerRank',
    category: 'Technical Events',
    subtitle: 'Tech Escape Room – Hack the System',
    date: '2026',
    details:
      'Represented Team Warriors at Bansal Institute of Science and Technology, Bhopal — coding, debugging, and logical challenges in a time-bound environment.',
    pdfUrl: '/assets/certificates/hackerrank-tech-escape-room.pdf',
    downloadName: 'Harshad-Kakde-HackerRank-Tech-Escape-Room.pdf',
    accent: 'violet',
  },
  {
    id: 'mlsa-tech-escape-room',
    title: 'Certificate of Participation',
    issuer: 'Microsoft Learn Student Ambassador',
    category: 'Technical Events',
    subtitle: 'Tech Escape Room – Hack the System',
    date: '2026',
    details:
      'Represented Team Warriors at Bansal Institute of Science and Technology, Bhopal, demonstrating problem-solving and analytical skills.',
    pdfUrl: '/assets/certificates/mlsa-tech-escape-room.pdf',
    downloadName: 'Harshad-Kakde-MLSA-Tech-Escape-Room.pdf',
    accent: 'cyan',
  },
  {
    id: 'google-ambassador-tech-escape-room',
    title: 'Certificate of Participation',
    issuer: 'Google Student Ambassador Program',
    category: 'Technical Events',
    subtitle: 'Tech Escape Room – Hack the System',
    date: '8 April 2026',
    credentialId: 'CERT-2026-0007',
    details:
      'Represented Team Warriors at Bansal Institute of Science and Technology, Bhopal in coding, debugging, and logical challenges.',
    pdfUrl: '/assets/certificates/google-ambassador-tech-escape-room.pdf',
    downloadName: 'Harshad-Kakde-Google-Student-Ambassador-Tech-Escape-Room.pdf',
    accent: 'gold',
  },
  {
    id: 'promptwars-devlinkhub',
    title: 'Certificate of Participation',
    issuer: 'PromptWars × DevLinkHub',
    category: 'Technical Events',
    subtitle: '8-Hour AI Buildathon • BIST, Bhopal',
    date: '01 Dec 2026',
    credentialId: 'CERT-2026-0201',
    details:
      '8-hour AI Buildathon organized with Bansal Institute of Science and Technology, Google for Developers, H2S, and DNDC.',
    pdfUrl: '/assets/certificates/promptwars-devlinkhub-buildathon.pdf',
    downloadName: 'Harshad-Kakde-PromptWars-DevLinkHub-Buildathon.pdf',
    accent: 'crimson',
  },
  {
    id: 'bharatxr-snap-ar',
    title: 'Certificate of Participation',
    issuer: 'BharatXR × Snap AR × Arexa',
    category: 'Workshops',
    subtitle: 'Build for Snap — AR Lens Workshop',
    date: 'December 2025',
    credentialId: 'BXRUID-A32486BC',
    details:
      'Hands-on workshop and creativity in building Snapchat Augmented Reality lenses using Lens Studio.',
    pdfUrl: '/assets/certificates/bharatxr-snap-ar-build-for-snap.pdf',
    downloadName: 'Harshad-Kakde-BharatXR-SnapAR-Build-For-Snap.pdf',
    accent: 'gold',
  },
  {
    id: 'harvard-cs50-python',
    title: "CS50's Introduction to Programming with Python",
    issuer: 'Harvard University (CS50)',
    category: 'Learning & Development',
    subtitle: 'CS50P Official Certificate',
    date: '2026',
    details:
      'Completed Harvard University CS50P curriculum covering Pythonic problem-solving, functions, libraries, unit tests, and OOP.',
    pdfUrl: '/assets/certificates/harvard-cs50-python.pdf',
    downloadName: 'Harshad-Kakde-Harvard-CS50-Python.pdf',
    accent: 'crimson',
  },
  {
    id: 'saylor-prdv102',
    title: 'PRDV102: Resume Writing',
    issuer: 'Saylor Academy',
    category: 'Professional Skills',
    subtitle: 'Duration: 8 Hours',
    date: 'November 4, 2025',
    credentialId: '9334602255HK',
    details:
      'Completed Saylor Academy PRDV102 course on professional resume structure, clarity, and career communication.',
    pdfUrl: '/assets/certificates/saylor-prdv102-resume-writing.pdf',
    downloadName: 'Harshad-Kakde-Saylor-PRDV102-Resume-Writing.pdf',
    accent: 'violet',
  },
  {
    id: 'saylor-prdv103',
    title: 'PRDV103: Interviewing Skills',
    issuer: 'Saylor Academy',
    category: 'Professional Skills',
    subtitle: 'Duration: 4 Hours',
    date: 'September 24, 2025',
    credentialId: '6075156298HK',
    details:
      'Completed Saylor Academy PRDV103 course on structured technical and behavioral interview preparation.',
    pdfUrl: '/assets/certificates/saylor-prdv103-interviewing-skills.pdf',
    downloadName: 'Harshad-Kakde-Saylor-PRDV103-Interviewing-Skills.pdf',
    accent: 'cyan',
  },
];

export const VIEWER_PROFILES: ViewerProfile[] = [
  {
    id: 'developer',
    name: 'Developer',
    tagline: 'Code, Architecture & Repositories',
    description:
      'Explore my projects, programming languages, GitHub repositories, and engineering workflow.',
    heroBadge: 'DEVELOPER EDITION',
    heroFocusNote:
      'Curated for engineers: featuring Grievance IQ, BIST Campus Connect, system architecture, and C++/Python/TypeScript craft.',
    primaryTarget: 'projects',
    rowOrder: [
      'featured-projects',
      'web-development',
      'skills-tech',
      'coding-journey',
      'featured-experiments',
      'ai-ml',
      'achievements-row',
      'learning-universe',
    ],
    sectionOrder: ['projects', 'skills', 'journey', 'achievements', 'about'],
  },
  {
    id: 'ai-explorer',
    name: 'AI Explorer',
    tagline: 'Intelligence Systems & ML Foundations',
    description:
      'Explore AI/ML projects, root-cause intelligence, experiments, and future AI ambitions.',
    heroBadge: 'AI EXPLORER EDITION',
    heroFocusNote:
      'Curated for AI enthusiasts: spotlighting Grievance IQ, B.Tech AIML coursework, PromptWars AI Buildathon, and Python intelligence.',
    primaryTarget: 'skills',
    rowOrder: [
      'ai-ml',
      'featured-projects',
      'featured-experiments',
      'learning-universe',
      'skills-tech',
      'achievements-row',
      'coding-journey',
      'web-development',
    ],
    sectionOrder: ['skills', 'projects', 'achievements', 'journey', 'about'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    tagline: 'Credentials, Skills & Impact',
    description:
      'Explore my professional introduction, verified certificates, core skills, and contact links.',
    heroBadge: 'RECRUITER BRIEFING',
    heroFocusNote:
      'Structured overview: verified academic background at BIST Bhopal, Harvard CS50P, Saylor credentials, and real deployed projects.',
    primaryTarget: 'about',
    rowOrder: [
      'featured-projects',
      'achievements-row',
      'skills-tech',
      'coding-journey',
      'learning-universe',
      'ai-ml',
      'web-development',
      'featured-experiments',
    ],
    sectionOrder: ['about', 'achievements', 'projects', 'skills', 'journey'],
  },
  {
    id: 'curious-visitor',
    name: 'Curious Visitor',
    tagline: 'Interactive Story Tour',
    description:
      'Explore my complete portfolio through an engaging, story-driven cinematic tour.',
    heroBadge: 'CINEMATIC TOUR',
    heroFocusNote:
      'Guided storytelling: discover the person behind the code, standout projects, 3D visual experiments, and milestones.',
    primaryTarget: 'projects',
    rowOrder: [
      'featured-projects',
      'learning-universe',
      'featured-experiments',
      'ai-ml',
      'coding-journey',
      'achievements-row',
      'web-development',
      'skills-tech',
    ],
    sectionOrder: ['about', 'projects', 'journey', 'achievements', 'skills'],
  },
  {
    id: 'my-universe',
    name: 'My Universe',
    tagline: 'Full Unfiltered Experience',
    description:
      'Explore my complete journey, interests, projects, certificates, and personal developer identity.',
    heroBadge: 'COMPLETE UNIVERSE',
    heroFocusNote:
      'Every chapter unlocked: browse all projects, 3D neural constellation, engineering timeline, and achievement museum freely.',
    primaryTarget: 'projects',
    rowOrder: [
      'featured-projects',
      'ai-ml',
      'web-development',
      'coding-journey',
      'skills-tech',
      'achievements-row',
      'learning-universe',
      'featured-experiments',
    ],
    sectionOrder: ['about', 'skills', 'projects', 'journey', 'achievements'],
  },
];

export interface StreamingCardItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  status?: string;
  projectId?: string;
  certificateId?: string;
  targetSection?: UniverseSection;
  githubUrl?: string;
  liveUrl?: string;
}

export interface StreamingRow {
  id: string;
  title: string;
  subtitle: string;
  items: StreamingCardItem[];
}

export const STREAMING_ROWS: StreamingRow[] = [
  {
    id: 'featured-projects',
    title: 'Featured Projects',
    subtitle: 'Original software & AI builds with source code and live deployments',
    items: [
      {
        id: 'sp-grievance-iq',
        title: 'Grievance IQ',
        category: 'AI / Root Cause Intelligence',
        description:
          'Identifies recurring complaints, uncovers systemic root causes, and helps prevent repeat issues.',
        tags: ['Python', 'Artificial Intelligence', 'Claude'],
        status: 'Active Build',
        projectId: 'grievance-iq',
        githubUrl: 'https://github.com/harshadkakde/grievance-iq',
      },
      {
        id: 'sp-bist-campus',
        title: 'BIST Campus Connect',
        category: 'Web Application',
        description:
          'Unified digital campus companion centralizing notices and student workflows for BIST Bhopal.',
        tags: ['TypeScript', 'React', 'Vercel'],
        status: 'Live Production',
        projectId: 'bist-campus-connect',
        githubUrl: 'https://github.com/harshadkakde/college_app',
        liveUrl: 'https://bist-college-campus-connect-campusmate4.vercel.app',
      },
      {
        id: 'sp-cinema-portfolio',
        title: '3D Developer Universe',
        category: 'Creative 3D Web',
        description:
          'Interactive Three.js & GSAP streaming portfolio showcasing projects, skills, and achievements.',
        tags: ['React', 'Three.js', 'GSAP'],
        status: 'Live Production',
        projectId: 'cinematic-portfolio',
        githubUrl: 'https://github.com/harshadkakde/portfolio',
        liveUrl: 'https://portfolio-campusmate4.vercel.app',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent systems, coursework, and AI buildathons',
    items: [
      {
        id: 'ai-grievance',
        title: 'Root Cause AI Engine',
        category: 'AI Architecture',
        description:
          'Pattern clustering and root-cause reasoning designed inside Grievance IQ.',
        tags: ['Python', 'AI', 'Clustering'],
        status: 'Featured',
        projectId: 'grievance-iq',
        githubUrl: 'https://github.com/harshadkakde/grievance-iq',
      },
      {
        id: 'ai-promptwars',
        title: 'PromptWars × DevLinkHub',
        category: '8-Hour AI Buildathon',
        description:
          'Built practical AI solutions under an 8-hour challenge at BIST Bhopal.',
        tags: ['AI Buildathon', 'Problem Solving', 'BIST'],
        status: 'Certified',
        certificateId: 'promptwars-devlinkhub',
      },
      {
        id: 'ai-btech',
        title: 'B.Tech AIML Track',
        category: 'Academic Foundation',
        description:
          'Pursuing B.Tech in Artificial Intelligence & Machine Learning (2025–2029) at RGPV.',
        tags: ['AIML', 'Mathematics', 'Algorithms'],
        status: 'In Progress',
        targetSection: 'journey',
      },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Responsive TypeScript, React, and modern UI engineering',
    items: [
      {
        id: 'web-bist',
        title: 'BIST Campus Connect',
        category: 'Student Platform',
        description:
          'Responsive campus portal built with TypeScript and deployed on Vercel.',
        tags: ['TypeScript', 'React', 'Responsive UI'],
        status: 'Live',
        projectId: 'bist-campus-connect',
        githubUrl: 'https://github.com/harshadkakde/college_app',
        liveUrl: 'https://bist-college-campus-connect-campusmate4.vercel.app',
      },
      {
        id: 'web-universe',
        title: '3D Streaming Interface',
        category: 'Frontend Architecture',
        description:
          'Space Grotesk, Inter & Bebas Neue typography on a Deep Crimson Burgundy UI with Three.js.',
        tags: ['React', 'Tailwind CSS', 'Motion'],
        status: 'Live',
        projectId: 'cinematic-portfolio',
        githubUrl: 'https://github.com/harshadkakde/portfolio',
        liveUrl: 'https://portfolio-campusmate4.vercel.app',
      },
    ],
  },
  {
    id: 'coding-journey',
    title: 'Coding Journey',
    subtitle: 'Key academic and technical milestones',
    items: JOURNEY_MILESTONES.map((m) => ({
      id: `jm-${m.id}`,
      title: m.title,
      category: `${m.year} • ${m.tag}`,
      description: m.description,
      tags: [m.organization],
      status: m.type.toUpperCase(),
      targetSection: 'journey' as UniverseSection,
    })),
  },
  {
    id: 'skills-tech',
    title: 'Skills & Technologies',
    subtitle: 'Core languages, AI/ML foundations, and engineering tools',
    items: SKILL_CONSTELLATION.map((s) => ({
      id: `sk-${s.name.toLowerCase().replace(/\s+/g, '-')}`,
      title: s.name,
      category: s.category,
      description: s.detail,
      tags: [s.category],
      targetSection: 'skills' as UniverseSection,
    })),
  },
  {
    id: 'achievements-row',
    title: 'Achievements & Certificates',
    subtitle: 'Verified participation and course credentials',
    items: CERTIFICATES.map((c) => ({
      id: `cert-${c.id}`,
      title: `${c.issuer} — ${c.title}`,
      category: c.category,
      description: `${c.subtitle} (${c.date})`,
      tags: c.credentialId ? [c.credentialId, c.category] : [c.category],
      status: 'Verified PDF',
      certificateId: c.id,
    })),
  },
  {
    id: 'learning-universe',
    title: 'My Learning Universe',
    subtitle: 'Workshops, certifications, and hands-on challenges',
    items: [
      {
        id: 'lu-cs50',
        title: 'Harvard CS50P Python',
        category: 'Learning & Development',
        description:
          'Completed Harvard University CS50 Introduction to Programming with Python.',
        tags: ['Python', 'OOP', 'Unit Tests'],
        status: 'Certified',
        certificateId: 'harvard-cs50-python',
      },
      {
        id: 'lu-snap',
        title: 'BharatXR × Snap AR',
        category: 'AR Workshop',
        description:
          'Hands-on Build for Snap workshop creating Augmented Reality lenses in Lens Studio.',
        tags: ['Snap AR', 'Lens Studio', 'XR'],
        status: 'Dec 2025',
        certificateId: 'bharatxr-snap-ar',
      },
      {
        id: 'lu-escape',
        title: 'Tech Escape Room',
        category: 'Technical Event',
        description:
          'Team Warriors coding & debugging challenge backed by HackerRank, MLSA & Google Ambassador.',
        tags: ['HackerRank', 'Debugging', 'Team Warriors'],
        status: '2026',
        certificateId: 'hackerrank-tech-escape-room',
      },
    ],
  },
  {
    id: 'featured-experiments',
    title: 'Featured Experiments',
    subtitle: 'Interactive 3D web and AI engineering explorations',
    items: [
      {
        id: 'exp-webgl',
        title: 'WebGL Spatial Tunnel',
        category: 'Three.js Experiment',
        description:
          'Scroll-driven camera flight through concentric depth rings and responsive particle lighting.',
        tags: ['Three.js', 'WebGL', 'Camera Flight'],
        targetSection: 'hero',
      },
      {
        id: 'exp-brain',
        title: 'Neural Brain Constellation',
        category: 'Interactive Graph',
        description:
          '3D-tilted skill network illuminating synaptic connections across AI, Python, C++, and Web.',
        tags: ['Framer Motion', 'SVG', '3D Tilt'],
        targetSection: 'skills',
      },
      {
        id: 'exp-clusters',
        title: 'Repeat Complaint Detection',
        category: 'AI Pattern Logic',
        description:
          'Structured root-cause intelligence workflow for surfacing recurring organizational issues.',
        tags: ['Python', 'Root Cause', 'AI'],
        projectId: 'grievance-iq',
        githubUrl: 'https://github.com/harshadkakde/grievance-iq',
      },
    ],
  },
];
