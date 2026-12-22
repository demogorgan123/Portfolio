export type ProjectCategory = 'All' | 'Research' | 'Analytics' | 'Community';
export type SkillCategory = 'All' | 'Statistics' | 'Python & Data' | 'Research Tools' | 'Leadership';
export type BlogCategory = 'All' | 'Data Engineering' | 'Statistics' | 'Workflow' | 'Community';

export interface ProfileLinks {
  email: string;
  linkedin: string;
  github: string;
  resumePdf: string;
  seerRepo: string;
}

export const PROFILE = {
  name: 'Sumit Kumar',
  shortRole: 'BS Statistics Undergraduate',
  affiliation: 'Banaras Hindu University',
  location: 'Varanasi, Uttar Pradesh, India',
  headline: 'Turning large datasets into clear statistical stories.',
  summary:
    'Statistics undergraduate at Banaras Hindu University focused on statistical analysis, Python programming, and empirical research. I build reproducible data-cleaning pipelines and analyze multi-decade public health records alongside campus coding initiatives.',
  links: {
    email: 'sumitkumar739382@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sumit-kumar13',
    github: 'https://github.com/sumitkumar739382-dotcom',
    resumePdf: '/assets/aistudio/Profile_7b9c554a.pdf',
    seerRepo: 'https://github.com/sumitkumar739382-dotcom/SEER-Cancer-Analysis',
  } satisfies ProfileLinks,
  stats: [
    { value: '4.2M+', label: 'SEER Patient Records Analyzed' },
    { value: '23 Yrs', label: 'Incidence Window (2000–2023)' },
    { value: '5 Types', label: 'Major Cancers Compared' },
    { value: '2024–28', label: 'B.Sc. Statistics at BHU' },
  ],
  languages: [
    { name: 'English', proficiency: 'Professional Working' },
    { name: 'Hindi', proficiency: 'Native or Bilingual' },
  ],
};

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  organization: string;
  summary: string;
  visualType: 'seer-trends' | 'etl-pipeline' | 'deloitte-sim' | 'statistella' | 'debuggers';
  tools: string[];
  featured?: boolean;
  repoUrl?: string;
  externalUrl?: string;
  highlights: string[];
  methodology: { step: string; detail: string }[];
  relatedSkillIds: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'seer-cancer-analysis',
    title: 'SEER Cancer Analysis (2000–2023)',
    subtitle: 'Comparative statistical study of five major cancer types across 4.2 million records',
    category: 'Research',
    year: '2026',
    role: 'Statistics Research Intern',
    organization: 'Department of Statistics, BHU',
    summary:
      'A comparative epidemiological study conducted under Prof. Sanjay Kumar Singh examining Breast, Liver, Lung, Prostate, and Stomach cancers using U.S. National Cancer Institute SEER registry data. Includes descriptive moments, skewness, kurtosis, survival analysis, and 23-year incidence trends.',
    visualType: 'seer-trends',
    tools: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook', 'SEER*Stat'],
    featured: true,
    repoUrl: 'https://github.com/sumitkumar739382-dotcom/SEER-Cancer-Analysis',
    highlights: [
      'Processed 4.2 million patient records sourced from the U.S. National Cancer Institute SEER database.',
      'Computed central tendency, dispersion, skewness, kurtosis, and survival summaries across five cancer cohorts.',
      'Mapped 23-year longitudinal incidence shifts spanning 2000 through 2023.',
      'Open-sourced the complete Python cleaning workflow on GitHub for reproducibility.',
    ],
    methodology: [
      { step: '01. Registry Extraction', detail: 'Exported cohort slices for Breast, Liver, Lung, Prostate, and Stomach cancers via SEER*Stat.' },
      { step: '02. Schema Normalization', detail: 'Standardized categorical codings, unknown/missing placeholders, and numeric dtypes in pandas and NumPy.' },
      { step: '03. Distribution & Survival', detail: 'Evaluated higher-order moments (skewness, kurtosis), dispersion, and survival profiles per site.' },
      { step: '04. Longitudinal Comparison', detail: 'Visualized 23-year incidence trajectories across all five cohorts using Matplotlib and Seaborn.' },
    ],
    relatedSkillIds: ['python', 'pandas', 'statistical-analysis', 'survival-analysis', 'seer-stat'],
  },
  {
    id: 'health-registry-pipeline',
    title: 'Health Registry Data Cleaning Pipeline',
    subtitle: 'Modular pandas & NumPy preprocessing workflow for multi-million-row public datasets',
    category: 'Research',
    year: '2026',
    role: 'Lead Author',
    organization: 'Open-Source Research Utility',
    summary:
      'Built during the BHU Statistics internship to turn raw, inconsistently formatted SEER*Stat text exports into clean, memory-efficient analytical tables ready for survival modeling and visualization.',
    visualType: 'etl-pipeline',
    tools: ['Python', 'pandas', 'NumPy', 'Jupyter Notebook'],
    repoUrl: 'https://github.com/sumitkumar739382-dotcom/SEER-Cancer-Analysis',
    highlights: [
      'Memory-aware column casting and chunk-friendly parsing for 4.2M-row registry files.',
      'Systematic recoding of sentinel missing values before computing statistical moments.',
      'Documented notebook stages so fellow students and researchers can reproduce every filter step.',
    ],
    methodology: [
      { step: '01. Ingestion Audit', detail: 'Inspected raw headers, encoding quirks, and sparse registry fields across export batches.' },
      { step: '02. Deterministic Cleaning', detail: 'Applied vectorized pandas transforms to strip invalid codes and enforce strict column types.' },
      { step: '03. Verification Checks', detail: 'Cross-checked row counts and cohort totals before and after each cleaning stage.' },
    ],
    relatedSkillIds: ['python', 'pandas', 'numpy', 'jupyter'],
  },
  {
    id: 'deloitte-data-simulation',
    title: 'Deloitte Australia Data Analytics Simulation',
    subtitle: 'Practical job simulation focused on data inspection, classification, and reporting',
    category: 'Analytics',
    year: '2026',
    role: 'Participant',
    organization: 'Deloitte Australia (Job Simulation)',
    summary:
      'Completed structured analytical tasks mirroring commercial data analytics workflows — turning raw operational records into structured summaries, spotting anomalies, and framing clear takeaways for stakeholders.',
    visualType: 'deloitte-sim',
    tools: ['Data Analysis', 'MS Excel', 'Python', 'Visualization'],
    externalUrl: 'https://www.linkedin.com/in/sumit-kumar13',
    highlights: [
      'Structured messy operational datasets into clean analytical views ready for decision review.',
      'Evaluated patterns and disparities across grouped segments using spreadsheet modeling.',
      'Practiced translating quantitative findings into concise, non-technical summaries.',
    ],
    methodology: [
      { step: '01. Data Audit', detail: 'Reviewed source fields for completeness, formatting anomalies, and grouping integrity.' },
      { step: '02. Comparative Analysis', detail: 'Aggregated metrics across categories to surface meaningful outliers.' },
      { step: '03. Clear Reporting', detail: 'Distilled findings into straightforward visual takeaways and recommendations.' },
    ],
    relatedSkillIds: ['data-analysis', 'excel', 'matplotlib'],
  },
  {
    id: 'statistella-bash',
    title: 'Statistella — B.A.S.H 8.0 Analytics Challenge',
    subtitle: 'Competitive data analytics participation emphasizing rapid quantitative problem solving',
    category: 'Analytics',
    year: '2026',
    role: 'Competitor',
    organization: 'B.A.S.H 8.0: Business Associates Special Hours',
    summary:
      'Participated in the Statistella data analytics competition, applying exploratory statistical reasoning, pattern detection, and structured communication under competitive time constraints.',
    visualType: 'statistella',
    tools: ['Statistical Data Analysis', 'MS Excel', 'Python', 'Descriptive Statistics'],
    externalUrl: 'https://www.linkedin.com/in/sumit-kumar13',
    highlights: [
      'Tackled applied statistical case questions under strict round timelines.',
      'Balanced analytical rigor with crisp presentation of core insights.',
      'Earned the official Certificate of Participation in Statistella.',
    ],
    methodology: [
      { step: '01. Problem Framing', detail: 'Isolated target metrics, constraints, and decision questions quickly.' },
      { step: '02. Exploratory Summary', detail: 'Used descriptive statistics to uncover trends and data skew.' },
      { step: '03. Insight Synthesis', detail: 'Organized evidence into a coherent analytical narrative.' },
    ],
    relatedSkillIds: ['statistical-analysis', 'data-analysis', 'descriptive-stats'],
  },
  {
    id: 'the-debuggers-bhu',
    title: 'The Debuggers: BHU Coding Club',
    subtitle: 'Co-founded and coordinated student-faculty programming community at BHU',
    category: 'Community',
    year: '2025–2026',
    role: 'Co-Founder & Coordinator',
    organization: 'Banaras Hindu University',
    summary:
      'Co-founded The Debuggers to build a welcoming, collaborative programming culture across students and faculty at Banaras Hindu University, managing events, teams, and peer learning initiatives for a full academic year.',
    visualType: 'debuggers',
    tools: ['Leadership', 'Event Planning', 'Team Coordination', 'Community Building'],
    externalUrl: 'https://www.linkedin.com/in/sumit-kumar13',
    highlights: [
      'Co-founded the club to connect BHU students and faculty around practical programming.',
      'Planned and hosted coding events designed to strengthen hands-on problem solving.',
      'Coordinated diverse student teams to ensure smooth communication and execution.',
      'Fostered a peer-driven learning environment encouraging steady skill growth.',
    ],
    methodology: [
      { step: '01. Foundation', detail: 'Aligned founding students and faculty mentors around shared learning goals.' },
      { step: '02. Event Execution', detail: 'Organized recurring coding sessions and collaborative club activities.' },
      { step: '03. Team Operations', detail: 'Distributed ownership across coordinators and kept execution on schedule.' },
    ],
    relatedSkillIds: ['leadership', 'event-coordination', 'team-management'],
  },
];

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  contextLabel: string;
  strength: number; // Visual index 1–5 (mapped to clean segmented blocks, not fake percentages)
  description: string;
  appliedIn: string[];
  relatedProjectIds: string[];
  relatedBlogIds: string[];
}

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Python & Data',
    contextLabel: 'Core Language',
    strength: 5,
    description:
      'Primary programming language for data cleaning, exploratory scripts, statistical computation, and reproducible analysis notebooks.',
    appliedIn: ['SEER Cancer Analysis (4.2M records)', 'Health Registry Cleaning Pipeline', 'Python Certification'],
    relatedProjectIds: ['seer-cancer-analysis', 'health-registry-pipeline'],
    relatedBlogIds: ['cleaning-4-million-seer-rows', 'reproducible-jupyter-workflows'],
  },
  {
    id: 'statistical-analysis',
    name: 'Statistical Data Analysis',
    category: 'Statistics',
    contextLabel: 'Academic Major',
    strength: 5,
    description:
      'Groundwork in undergraduate statistics from Banaras Hindu University, combining theoretical rigor with practical epidemiological and business datasets.',
    appliedIn: ['B.Sc. Statistics at BHU (2024–2028)', 'Dept. of Statistics Research Internship', 'Statistella Competition'],
    relatedProjectIds: ['seer-cancer-analysis', 'statistella-bash'],
    relatedBlogIds: ['skewness-kurtosis-survival-data'],
  },
  {
    id: 'pandas',
    name: 'pandas',
    category: 'Python & Data',
    contextLabel: 'Research Pipeline',
    strength: 5,
    description:
      'Large-scale tabular wrangling: dtype optimization, missing-code normalization, grouped cohort aggregations, and time-series slicing.',
    appliedIn: ['SEER Cancer Analysis (2000–2023)', 'Health Registry Cleaning Pipeline'],
    relatedProjectIds: ['seer-cancer-analysis', 'health-registry-pipeline'],
    relatedBlogIds: ['cleaning-4-million-seer-rows'],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Python & Data',
    contextLabel: 'Vectorized Math',
    strength: 4,
    description:
      'Array-based numerical operations supporting fast preprocessing, conditional recoding, and summary moment calculations across millions of rows.',
    appliedIn: ['SEER Cancer Analysis', 'Health Registry Cleaning Pipeline'],
    relatedProjectIds: ['seer-cancer-analysis', 'health-registry-pipeline'],
    relatedBlogIds: ['cleaning-4-million-seer-rows'],
  },
  {
    id: 'descriptive-stats',
    name: 'Descriptive Statistics & Moments',
    category: 'Statistics',
    contextLabel: 'Research Applied',
    strength: 5,
    description:
      'Evaluating central tendency, dispersion, skewness, and kurtosis to understand asymmetry and heavy tails before interpreting cohort averages.',
    appliedIn: ['Comparative Analysis of 5 Cancer Types', 'Statistella Analytics Challenge'],
    relatedProjectIds: ['seer-cancer-analysis', 'statistella-bash'],
    relatedBlogIds: ['skewness-kurtosis-survival-data'],
  },
  {
    id: 'survival-analysis',
    name: 'Survival & Trend Analysis',
    category: 'Statistics',
    contextLabel: 'Applied Research',
    strength: 4,
    description:
      'Longitudinal analysis of 23-year cancer incidence trajectories and survival distributions across Breast, Liver, Lung, Prostate, and Stomach cohorts.',
    appliedIn: ['Department of Statistics, BHU Internship (Prof. Sanjay Kumar Singh)'],
    relatedProjectIds: ['seer-cancer-analysis'],
    relatedBlogIds: ['skewness-kurtosis-survival-data'],
  },
  {
    id: 'data-analysis',
    name: 'Exploratory Data Analysis',
    category: 'Python & Data',
    contextLabel: 'Core Practice',
    strength: 5,
    description:
      'Translating raw records into structured questions, clean summaries, anomaly checks, and interpretable visual narratives.',
    appliedIn: ['Deloitte Australia Data Analytics Simulation', 'Statistella (B.A.S.H 8.0)', 'SEER Cancer Study'],
    relatedProjectIds: ['deloitte-data-simulation', 'statistella-bash', 'seer-cancer-analysis'],
    relatedBlogIds: ['reproducible-jupyter-workflows'],
  },
  {
    id: 'matplotlib',
    name: 'Matplotlib & Seaborn',
    category: 'Research Tools',
    contextLabel: 'Visualization',
    strength: 4,
    description:
      'Crafting clear statistical graphics — incidence trend lines, distribution plots, and comparative cohort figures for academic reporting.',
    appliedIn: ['SEER 23-Year Trend Visualization', 'Deloitte Analytics Reporting'],
    relatedProjectIds: ['seer-cancer-analysis', 'deloitte-data-simulation'],
    relatedBlogIds: ['skewness-kurtosis-survival-data'],
  },
  {
    id: 'jupyter',
    name: 'Jupyter Notebook',
    category: 'Research Tools',
    contextLabel: 'Workflow',
    strength: 5,
    description:
      'Structuring readable, step-by-step analysis notebooks that pair narrative context, preprocessing code, and reproducible visual outputs.',
    appliedIn: ['SEER-Cancer-Analysis Repository', 'Academic Coursework'],
    relatedProjectIds: ['seer-cancer-analysis', 'health-registry-pipeline'],
    relatedBlogIds: ['reproducible-jupyter-workflows'],
  },
  {
    id: 'seer-stat',
    name: 'SEER*Stat',
    category: 'Research Tools',
    contextLabel: 'Domain Tool',
    strength: 4,
    description:
      'Querying and exporting population-based cancer registry data from the U.S. National Cancer Institute SEER program for downstream Python analysis.',
    appliedIn: ['Department of Statistics, BHU Research Internship'],
    relatedProjectIds: ['seer-cancer-analysis'],
    relatedBlogIds: ['reproducible-jupyter-workflows'],
  },
  {
    id: 'excel',
    name: 'MS Excel',
    category: 'Research Tools',
    contextLabel: 'Applied Analytics',
    strength: 4,
    description:
      'Structured tabular summaries, quick verification checks, and business-ready spreadsheet reporting alongside Python pipelines.',
    appliedIn: ['SEER Verification Checks', 'Deloitte Data Analytics Simulation', 'Statistella Competition'],
    relatedProjectIds: ['deloitte-data-simulation', 'statistella-bash', 'seer-cancer-analysis'],
    relatedBlogIds: ['reproducible-jupyter-workflows'],
  },
  {
    id: 'leadership',
    name: 'Community Leadership',
    category: 'Leadership',
    contextLabel: 'Co-Founder Role',
    strength: 5,
    description:
      'Building inclusive student-faculty technical environments, aligning teams around clear goals, and mentoring peers to develop coding habits.',
    appliedIn: ['The Debuggers: BHU Coding Club (Sep 2025 – Aug 2026)'],
    relatedProjectIds: ['the-debuggers-bhu'],
    relatedBlogIds: ['co-founding-the-debuggers-bhu'],
  },
  {
    id: 'event-coordination',
    name: 'Event Planning & Facilitation',
    category: 'Leadership',
    contextLabel: 'Club Operations',
    strength: 4,
    description:
      'Planning, scheduling, and running collaborative coding events and campus learning sessions that engage diverse participants.',
    appliedIn: ['The Debuggers: BHU Coding Club'],
    relatedProjectIds: ['the-debuggers-bhu'],
    relatedBlogIds: ['co-founding-the-debuggers-bhu'],
  },
  {
    id: 'team-management',
    name: 'Cross-Team Coordination',
    category: 'Leadership',
    contextLabel: 'Execution',
    strength: 4,
    description:
      'Maintaining clear communication across student teams and faculty advisors so club initiatives deliver consistently.',
    appliedIn: ['The Debuggers: BHU Coding Club'],
    relatedProjectIds: ['the-debuggers-bhu'],
    relatedBlogIds: ['co-founding-the-debuggers-bhu'],
  },
];

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  duration: string;
  supervisor?: string;
  summary: string;
  bullets: string[];
  tools?: string[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'bhu-stats-intern',
    role: 'Statistics Research Intern',
    organization: 'Department of Statistics, Banaras Hindu University',
    location: 'Varanasi, Uttar Pradesh, India',
    period: 'June 2026 – June 2026',
    duration: '1 month',
    supervisor: 'Prof. Sanjay Kumar Singh',
    summary:
      'Conducted a comparative statistical analysis of five major cancer types (Breast, Liver, Lung, Prostate, and Stomach) using 4.2 million patient records from the SEER database (U.S. National Cancer Institute).',
    bullets: [
      'Built a complete data cleaning pipeline in Python (pandas, NumPy) for large-scale health registry data.',
      'Performed descriptive statistical analysis including measures of central tendency, dispersion, skewness, kurtosis, and survival analysis.',
      'Analyzed 23-year trends in cancer incidence across five cancer types (2000–2023).',
      'Open-sourced the cleaning pipeline on GitHub for the research community.',
    ],
    tools: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter Notebook', 'SEER*Stat', 'MS Excel'],
  },
  {
    id: 'the-debuggers-cofounder',
    role: 'Co-Founder and Coordinator',
    organization: 'The Debuggers : BHU Coding Club',
    location: 'Varanasi, Uttar Pradesh, India',
    period: 'September 2025 – August 2026',
    duration: '1 year',
    summary:
      'Co-founded The Debuggers: BHU Coding Club, fostering a collaborative programming environment for students and faculty.',
    bullets: [
      'Planned and organized events to enhance coding skills and community engagement.',
      'Managed diverse teams, ensuring effective communication and smooth execution of club activities.',
      'Cultivated a culture of learning and growth, empowering members to develop their skills.',
    ],
  },
];

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location?: string;
}

export const EDUCATION: EducationEntry[] = [
  {
    id: 'bhu-bsc',
    institution: 'Institute of Science — Banaras Hindu University',
    degree: 'Bachelor of Science',
    field: 'Statistics',
    period: '2024 – 2028',
    location: 'Varanasi, Uttar Pradesh, India',
  },
  {
    id: 'sant-kabir',
    institution: 'Sant Kabir Inter College',
    degree: 'Intermediate',
    field: 'Science',
    period: '2022 – 2024',
  },
];

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'deloitte-sim',
    title: 'Deloitte Australia — Data Analytics Job Simulation',
    issuer: 'Deloitte Australia',
    focus: 'Applied Data Analytics & Classification',
  },
  {
    id: 'india-ai-summit',
    title: 'INDIA AI IMPACT PRE-SUMMIT 2026',
    issuer: 'India AI Impact Initiative',
    focus: 'AI & Data Ecosystem Participation',
  },
  {
    id: 'statistella',
    title: 'Statistella: Data Analytics Competition of B.A.S.H 8.0',
    issuer: 'Business Associates Special Hours',
    focus: 'Certificate of Participation · Competitive Analytics',
  },
  {
    id: 'python-cert',
    title: 'Python',
    issuer: 'Verified Credential',
    focus: 'Core Programming for Data Analysis',
  },
];

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  codeSnippet?: {
    language: string;
    label: string;
    code: string;
  };
  callout?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: Exclude<BlogCategory, 'All'>;
  publishedAt: string;
  readTime: string;
  relatedProjectId?: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'cleaning-4-million-seer-rows',
    title: 'Cleaning 4.2 Million Health Registry Rows with pandas and NumPy',
    excerpt:
      'Practical notes on memory discipline, sentinel missing values, and deterministic preprocessing drawn from the SEER-Cancer-Analysis pipeline.',
    category: 'Data Engineering',
    publishedAt: 'June 2026',
    readTime: '6 min read',
    relatedProjectId: 'seer-cancer-analysis',
    sections: [
      {
        heading: 'Why raw registry exports break naive scripts',
        paragraphs: [
          'When you first export multi-decade cohorts from SEER*Stat, the challenge is rarely a fancy statistical model—it is getting 4.2 million rows into memory cleanly without silently corrupting your denominators.',
          'Large health registries frequently encode unknown values as text tokens such as "Unknown", "Blank(s)", or sentinel integers. If you leave those codes inside numeric survival fields and immediately call .mean(), your descriptive statistics become misleading before your analysis even starts.',
        ],
      },
      {
        heading: 'Enforcing explicit missing-value rules and lean dtypes',
        paragraphs: [
          'The biggest reliability win in our BHU cleaning pipeline was replacing ambiguous text sentinels with explicit NaN values and downcasting repeated categorical columns immediately during load. Categorical encoding keeps RAM usage predictable while speeding up groupby operations across cancer sites and diagnosis years.',
        ],
        codeSnippet: {
          language: 'python',
          label: 'Explicit sentinel handling and dtype optimization',
          code: `import numpy as np
import pandas as pd

UNKNOWN_TOKENS = ["Unknown", "Blank(s)", "Not applicable", "NA"]

df = pd.read_csv(
    "seer_export_2000_2023.csv",
    na_values=UNKNOWN_TOKENS,
    low_memory=False,
)

for col in ["cancer_site", "sex", "stage_summary"]:
    df[col] = df[col].astype("category")

df["survival_months"] = pd.to_numeric(df["survival_months"], errors="coerce")
df["year_dx"] = df["year_dx"].astype("int16")`,
        },
      },
      {
        heading: 'Verify row counts after every single stage',
        paragraphs: [
          'Rather than trusting a single chained transformation, logging exact cohort totals before and after filtering ensures that no subgroup disappears accidentally. Treating preprocessing as an auditable sequence makes it far easier to open-source the notebook for other students and researchers.',
        ],
        callout:
          'Rule of thumb: Never drop missing survival records silently—record what share of each cancer cohort is excluded so downstream comparisons stay transparent.',
      },
    ],
  },
  {
    id: 'skewness-kurtosis-survival-data',
    title: 'Beyond the Mean: Why Skewness and Kurtosis Matter in Survival Data',
    excerpt:
      'Averages compress too much reality in epidemiological cohorts. Here is why higher-order moments belong beside central tendency in every report.',
    category: 'Statistics',
    publishedAt: 'June 2026',
    readTime: '5 min read',
    relatedProjectId: 'seer-cancer-analysis',
    sections: [
      {
        heading: 'When two cohorts share a mean but tell different stories',
        paragraphs: [
          'In population cancer studies comparing Breast, Liver, Lung, Prostate, and Stomach cohorts, survival distributions are rarely symmetric bell curves. One site can display a sharp early drop followed by a thin tail; another can concentrate observations near a broad upper range.',
          'Reporting only the arithmetic mean hides asymmetry. Pairing central tendency (mean and median) with dispersion (standard deviation and interquartile range), skewness, and kurtosis gives an immediate diagnostic portrait of distribution shape.',
        ],
      },
      {
        heading: 'Computing comparable cohort summaries in Python',
        paragraphs: [
          'A compact grouped summary lets you spot heavy tails and strong right-skew before jumping into trend plots or hypothesis tests. When skewness diverges sharply across cancer sites, comparing medians alongside trimmed summaries prevents extreme tails from distorting conclusions.',
        ],
        codeSnippet: {
          language: 'python',
          label: 'Grouped descriptive moments across cancer sites',
          code: `summary = (
    df.groupby("cancer_site", observed=True)["survival_months"]
    .agg(
        count="count",
        mean="mean",
        median="median",
        std="std",
        skew=lambda s: s.skew(),
        kurtosis=lambda s: s.kurt(),
    )
    .round(2)
)
print(summary)`,
        },
      },
      {
        heading: 'Reading shape before drawing trend conclusions',
        paragraphs: [
          'Checking distribution moments early also flags data-entry artifacts—an unexpected spike in kurtosis often reveals a capped follow-up window or coding boundary rather than a genuine biological shift. Visual histograms in Seaborn always confirm what the summary table hints at.',
        ],
      },
    ],
  },
  {
    id: 'reproducible-jupyter-workflows',
    title: 'From SEER*Stat Exports to Reproducible Jupyter Workflows',
    excerpt:
      'Structuring student research notebooks so supervisors, peers, and future contributors can actually re-run your work without guesswork.',
    category: 'Workflow',
    publishedAt: 'May 2026',
    readTime: '5 min read',
    relatedProjectId: 'health-registry-pipeline',
    sections: [
      {
        heading: 'Separate cleaning from storytelling',
        paragraphs: [
          'Early on, it is tempting to pile extraction, cleaning, exploratory charts, and final presentation figures into one sprawling notebook. The moment a dataset grows beyond a few hundred thousand rows, re-running a cell at the bottom risks waiting minutes just to tweak a plot label.',
          'Splitting the workflow into numbered stages—raw audit, cleaning pipeline, descriptive analysis, and trend visualization—keeps iteration fast and makes git diffs meaningful.',
        ],
      },
      {
        heading: 'Documenting assumptions right beside the code',
        paragraphs: [
          'Every time a researcher exports from SEER*Stat or cross-checks summary totals in MS Excel, small choices are made: which years are included, how unknown staging is labeled, and which records are excluded. Putting those assumptions in short Markdown headers directly above the relevant Python cells turns a personal scratchpad into a shareable research artifact.',
        ],
        callout:
          'A clean notebook should read like a lab report: clear inputs, explicit exclusions, reproducible code, and figures that match the narrative.',
      },
    ],
  },
  {
    id: 'co-founding-the-debuggers-bhu',
    title: 'Co-Founding a Campus Coding Club: Lessons from The Debuggers at BHU',
    excerpt:
      'What a year of building a collaborative student-faculty programming community taught me about consistency, coordination, and peer learning.',
    category: 'Community',
    publishedAt: 'April 2026',
    readTime: '4 min read',
    relatedProjectId: 'the-debuggers-bhu',
    sections: [
      {
        heading: 'Starting with curiosity rather than prestige',
        paragraphs: [
          'When we co-founded The Debuggers at Banaras Hindu University in September 2025, our goal was simple: give students and faculty a low-friction place to write code together, ask honest questions, and debug real problems side by side.',
          'As a Statistics undergraduate, I saw firsthand how valuable programming fluency is across non-CS departments too. Opening events to beginners alongside experienced builders made the community noticeably stronger.',
        ],
      },
      {
        heading: 'Clear communication beats frantic last-minute sprints',
        paragraphs: [
          'Coordinating diverse student teams taught me that smooth event execution comes down to small, unglamorous habits: agreeing on responsibilities early, keeping schedules visible, and checking in quietly before deadlines arrive.',
          'By the end of the term, the reward was never just attendance counts—it was watching members help each other solve unfamiliar bugs with confidence.',
        ],
      },
    ],
  },
];
