export const HAS_RESUME_PDF = false;
export const HAS_SEER_TRENDS_IMAGE = true;

export interface ProfileLinks {
  email: string;
  linkedin: string;
  github: string;
  resumePdf: string;
}

export const PROFILE = {
  name: 'Sumit Kumar',
  headline: 'Statistics & Computing undergraduate at Banaras Hindu University',
  affiliation: 'Banaras Hindu University',
  location: 'Varanasi, India',
  intro:
    "I'm a third-year undergraduate working where statistics meets computing: cleaning real data, analysing it, and building things with it.",
  about:
    'Exploring research in biostatistics and statistical computing. Currently learning Power BI and extending my cancer data project with survival analysis.',
  photo: '/assets/aistudio/IMG-20260410-WA0248__1__e1f65dee.jpg',
  links: {
    email: 'sumitkumar739382@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sumit-kumar13',
    github: 'https://github.com/sumitkumar739382-dotcom',
    resumePdf: '/resume.pdf',
  } satisfies ProfileLinks,
};

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  visualType?: 'aiu-app' | 'numerical' | 'finance' | 'worksheets';
  imageSrc?: string;
  imageAlt?: string;
  tags: string[];
  featured: boolean;
  repoUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seer-cancer-data-analysis',
    title: 'SEER Cancer Data Analysis',
    description:
      'Python pipeline that cleans and analyses 4.2 million patient records (2000–2023) across breast, liver, lung, prostate and stomach cancers, with descriptive statistics, trends, figures and a report.',
    imageSrc: HAS_SEER_TRENDS_IMAGE ? '/assets/aistudio/seer-trends_3fe24a94.png' : undefined,
    imageAlt:
      'SEER cancer records by year of diagnosis, 2000 to 2023; liver shows the largest increase.',
    tags: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SEER*Stat'],
    featured: true,
    repoUrl: 'https://github.com/sumitkumar739382-dotcom/SEER-Cancer-Analysis',
  },
  {
    id: 'aiu-youth-fest-app',
    title: 'AIU Youth Fest App',
    description:
      'Android app for the AIU National Youth Fest at BHU: events, venues, campus map, notices and a staff portal, in English and Hindi. Built with contributions from my team, using AI-assisted development.',
    visualType: 'aiu-app',
    tags: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    featured: true,
    repoUrl: 'https://github.com/sumitkumar739382-dotcom/aiu-fest',
  },
  {
    id: 'numerical-computing',
    title: 'Numerical Computing',
    description:
      'Root finding, interpolation, integration, linear systems and ODEs in C and notebooks.',
    visualType: 'numerical',
    tags: ['C', 'Notebooks'],
    featured: false,
  },
  {
    id: 'personal-finance-analyzer',
    title: 'Personal Finance Analyzer',
    description:
      'Descriptive statistics and correlation written from scratch, without NumPy or pandas.',
    visualType: 'finance',
    tags: ['Python'],
    featured: false,
  },
  {
    id: 'semester-iii-statistics-worksheets',
    title: 'Semester III Statistics Worksheets',
    description: 'Goodness-of-fit, regression and sampling.',
    visualType: 'worksheets',
    tags: ['Statistics'],
    featured: false,
  },
];

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    category: 'Programming',
    items: ['Python', 'C', 'SQL', 'HTML'],
  },
  {
    id: 'statistics',
    category: 'Statistics',
    items: ['Descriptive statistics', 'Probability', 'Hypothesis testing', 'Regression'],
  },
  {
    id: 'tools',
    category: 'Tools',
    items: [
      'pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'Jupyter',
      'Google Colab',
      'Excel',
      'Git',
      'Linux (Mint, CLI basics)',
    ],
  },
  {
    id: 'learning',
    category: 'Learning',
    items: ['Power BI'],
  },
];

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  detail: string;
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'bhu-stats-intern',
    role: 'Statistics Research Intern',
    organization: 'Department of Statistics, BHU',
    period: 'June 2026',
    detail:
      'Supervisor: Prof. Sanjay Kumar Singh. Compared breast, liver, lung, prostate and stomach cancers using 4.2 million SEER records. Built a data cleaning pipeline in Python and analysed incidence trends over 2000–2023.',
  },
  {
    id: 'the-debuggers-cofounder',
    role: 'Co-Founder and Coordinator',
    organization: 'The Debuggers: BHU Coding Club',
    period: 'Sept 2025 – Aug 2026',
    detail: 'Organised coding events and managed teams.',
  },
];

export interface SgpaPoint {
  semester: string;
  value: number;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  cgpa?: string;
  cgpaValue?: number;
  sgpaSeries?: SgpaPoint[];
  coursework?: string[];
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'bhu-bsc-hons',
    degree: 'B.Sc. (Hons) Statistics with Computer Science',
    institution: 'Institute of Science, BHU',
    period: '2024–2028',
    cgpa: 'CGPA: 8.13 (up to Semester 4)',
    cgpaValue: 8.13,
    sgpaSeries: [
      { semester: 'Sem 1', value: 8.4 },
      { semester: 'Sem 2', value: 7.9 },
      { semester: 'Sem 3', value: 8.1 },
      { semester: 'Sem 4', value: 8.1 },
    ],
    coursework: [
      'Statistical Inference',
      'Probability Distributions',
      'Sampling Distributions',
      'Sample Surveys and Design of Experiments',
      'Applied Statistics',
      'Numerical Computing',
      'Data Structures and Algorithms',
      'Python Programming for Data Analytics',
      'C Programming',
    ],
  },
  {
    id: 'sant-kabir',
    degree: 'Intermediate (Science)',
    institution: 'Sant Kabir Inter College',
    period: '2022–2024',
  },
];

export interface CertificationEntry {
  id: string;
  title: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'india-ai-impact-2026',
    title:
      'India AI Impact Pre-Summit 2026: Workshop on Predictive Analytics for Agriculture, BHU (Jan 2026)',
  },
  {
    id: 'deloitte-sim',
    title: 'Deloitte Australia Data Analytics Job Simulation',
  },
  {
    id: 'python-programming',
    title: 'Python, Kaggle',
  },
  {
    id: 'statistella',
    title: 'Certificate of Participation: Statistella Data Analytics Competition, B.A.S.H 8.0',
  },
];

export interface VolunteeringEntry {
  id: string;
  title: string;
}

export const VOLUNTEERING: VolunteeringEntry[] = [
  {
    id: 'aakaksha-it-team',
    title: 'IT Team, Aakaksha Youth Festival',
  },
];
