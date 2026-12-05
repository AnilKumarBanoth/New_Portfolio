import type { TechIconKey } from '../components/TechIcons';

export type RoleKey = 'DBA' | 'FULL-STACK' | 'DESIGN';

export interface RoleProfile {
  id: RoleKey;
  label: string;
  shortTag: string;
  fullTitle: string;
  headline: string;
  intro: string;
  highlights: string[];
  highlightedSkills: string[];
}

export const HIRING_LOGISTICS = {
  availabilityStatus: 'Open to Work · Fresher (B.Tech 2026)',
  targetTracks: 'Software Trainee · Junior Software Engineer · Full-Stack · SQL & Databases',
  locations: 'Hyderabad, India · Remote Friendly',
} as const;

export const PERSON = {
  name: 'Banoth Anil Kumar',
  alternateName: 'Anil Kumar Banoth',
  brandMark: 'anil.banoth',
  siteUrl: 'https://new-portfolio-brown-omega.vercel.app',
  location: 'Hyderabad, India',
  remoteNote: 'Remote Friendly',
  statusBadge: 'Open to Work · B.Tech 2026',
  positioningHeadline:
    'Software Trainee / Junior Software Engineer | Full-Stack · SQL · Databases',
  supportingDescription:
    'B.Tech 2026 graduate. I build web apps with React, Node.js and Spring Boot, backed by hands-on database experience.',
  partTimeNote:
    'Currently undertaking part-time Articulate Storyline 360 content-development work on selected client projects alongside my primary focus on IT and software engineering.',
  email: 'anilbanoth.nayak@gmail.com',
  phone: '+91 9014665940',
  githubHandle: 'AnilKumarBanoth',
  links: {
    github: 'https://github.com/AnilKumarBanoth',
    linkedin: 'https://www.linkedin.com/in/90146anilkumar/',
    x: 'https://x.com/AnilNayak525136',
    cvPdf: '/Banoth_Anil_Kumar_CV.pdf',
  },
  photoUrl: '/assets/profile/anil-portrait.jpg',
} as const;

export const ROLE_PROFILES: Record<RoleKey, RoleProfile> = {
  'FULL-STACK': {
    id: 'FULL-STACK',
    label: 'Software Engineering',
    shortTag: 'React · Node.js · Spring Boot · TypeScript',
    fullTitle: 'Software Trainee / Junior Software Engineer',
    headline:
      'Building responsive web applications and REST APIs with React, Node.js, and Spring Boot.',
    intro:
      'B.Tech 2026 CSE graduate building full-stack projects with React, Next.js, Node.js, Express, Java Spring Boot, Python FastAPI, PostgreSQL, MySQL, and MongoDB.',
    highlights: [
      'Jalaganga Borewells ERP (Next.js + Supabase PostgreSQL, Live on Vercel)',
      'StrataPulse (Express 5 + PostgreSQL/Prisma + SSRF Guards + K8s)',
      'Enterprise HR (Java Spring Boot 3 + Angular) & HROne FastAPI',
    ],
    highlightedSkills: ['Java', 'TypeScript', 'React', 'Node.js', 'Spring Boot 3'],
  },
  DBA: {
    id: 'DBA',
    label: 'SQL & Databases',
    shortTag: 'MySQL · InnoDB · PostgreSQL · ClickHouse',
    fullTitle: 'Software Trainee (Database) & SQL Developer',
    headline:
      'Hands-on database internship experience across MySQL, InnoDB Cluster, backups, and SQL validation.',
    intro:
      'Software Trainee (Database) Intern at Vision Waves Technologies (Jun–Aug 2026) supporting Dev, QA, SIT, Demo, and Production workflows across MySQL, InnoDB Cluster, GTID, binlogs, ClickHouse, PostgreSQL, Linux, Docker, and Kubernetes.',
    highlights: [
      'Software Trainee (Database), Jun to Aug 2026 — Vision Waves Technologies',
      'MySQL InnoDB Cluster · GTID · Binary Logs · Slow-Query Checks',
      'mysqldump & MySQL Shell Backup/Restore · Linux & K8s Health Checks',
    ],
    highlightedSkills: ['SQL', 'MySQL 8.0 & InnoDB', 'PostgreSQL & Supabase', 'ClickHouse'],
  },
  DESIGN: {
    id: 'DESIGN',
    label: 'Design Skills',
    shortTag: 'Figma · Wireframes · Prototypes',
    fullTitle: 'UI/UX Design (Supporting Skill)',
    headline: 'Supporting UI/UX design skills with Figma wireframes and clickable prototypes.',
    intro:
      'Completed UI and UX Fellowship at What if Design (April 2025) and designed Figma prototypes (Bloomify, Fitness App, Makeup Kit, FlowPay) supporting full-stack frontend work.',
    highlights: [
      'UI and UX Fellowship — What if Design (Apr 2025)',
      'Figma Prototypes: Bloomify, Fitness App, Makeup Kit, FlowPay',
    ],
    highlightedSkills: ['Figma', 'Tailwind CSS', 'React'],
  },
};

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  environments: string[];
  summary: string;
  whatIDid: string[];
  measuredOutcomes: string[];
  tools: string[];
  pillars: {
    title: string;
    points: string[];
  }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'vision-waves-trainee',
    role: 'Software Trainee (Database)',
    company: 'Vision Waves Technologies',
    period: 'Jun to Aug 2026',
    location: 'India · Multi-Environment Operations',
    environments: ['Development', 'QA', 'SIT', 'Demo', 'Production'],
    summary:
      'Completed hands-on database operations internship supporting MySQL, InnoDB Cluster, ClickHouse, PostgreSQL, backup/restore checks, and Linux/Kubernetes server diagnostics across five lifecycle environments.',
    whatIDid: [
      'Executed SQL validation queries (joins, aggregations, schema checks, and transaction consistency checks) across Development, QA, SIT, Demo, and Production schemas.',
      'Checked MySQL 8.0 status variables, InnoDB Cluster / Group Replication quorum via MySQL Shell, GTID progression, binary logs, and error/slow-query logs.',
      'Performed and verified logical backups and isolated test-schema restores using mysqldump and MySQL Shell alongside post-migration row-count checks.',
      'Checked Linux server health, Docker containers, Kubernetes pod readiness (CrashLoopBackOff / Terminating diagnostics), Jenkins post-deployment checks, and explored MySQL monitoring with Prometheus exporter / PMM client.',
    ],
    measuredOutcomes: [
      'Supported database operations across all 5 lifecycle environments (Dev, QA, SIT, Demo, Production).',
      'Verified backup restore integrity across isolated test schemas via row-count and constraint SQL audits prior to migrations.',
      'Automated routine schema drift and post-deployment validation checks using Python and shell scripts.',
    ],
    tools: [
      'MySQL 8.0',
      'MySQL Shell',
      'InnoDB Cluster',
      'GTID & Binlogs',
      'ClickHouse',
      'PostgreSQL',
      'mysqldump',
      'Linux & Docker',
      'Kubernetes & Jenkins',
    ],
    pillars: [
      {
        title: 'Database Operations & SQL Validation',
        points: [
          'Supported MySQL, InnoDB Cluster, MySQL Router, GTID, and binlog verification checks alongside ClickHouse and PostgreSQL connectivity tasks.',
          'Verified mysqldump and MySQL Shell backup/restore consistency across Development, QA, SIT, Demo, and Production validation workflows.',
        ],
      },
      {
        title: 'Linux, Containers & Post-Deploy Checks',
        points: [
          'Checked Linux/Unix servers, Docker containers, Kubernetes pod readiness, and Jenkins CI/CD post-deployment smoke validations.',
        ],
      },
    ],
  },
];

export type SkillLevelTag = 'Used Directly' | 'Working' | 'Explored';

export interface SkillNode {
  name: string;
  level: SkillLevelTag;
  icon: TechIconKey;
  detail: string;
}

export interface SkillGroup {
  id: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Tools';
  title: string;
  summary: string;
  items: SkillNode[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'Languages',
    title: 'Languages',
    summary: 'Core programming and query languages used across backend, frontend, and database tasks.',
    items: [
      {
        name: 'SQL',
        level: 'Used Directly',
        icon: 'database',
        detail: 'Complex joins, aggregations, constraints, partitioning, indexing, and schema validation.',
      },
      {
        name: 'Java',
        level: 'Used Directly',
        icon: 'java',
        detail: 'Object-oriented backend development with Spring Boot 3, JPA, and DTO validation.',
      },
      {
        name: 'TypeScript',
        level: 'Used Directly',
        icon: 'typescript',
        detail: 'Strict typed full-stack development across React, Next.js, and Express APIs.',
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'Used Directly',
        icon: 'javascript',
        detail: 'Async APIs, DOM manipulation, Node.js services, and React state management.',
      },
      {
        name: 'Python',
        level: 'Working',
        icon: 'python',
        detail: 'FastAPI REST services (HROne Attendance API) and operational DB validation scripts.',
      },
    ],
  },
  {
    id: 'Frontend',
    title: 'Frontend',
    summary: 'Modern component architectures, responsive styling, and state-driven user interfaces.',
    items: [
      {
        name: 'React',
        level: 'Used Directly',
        icon: 'react',
        detail: 'Built TaskFlow Pro, interactive dashboards, and this portfolio with hooks and routing.',
      },
      {
        name: 'Next.js (App Router)',
        level: 'Used Directly',
        icon: 'nextjs',
        detail: 'Used in Jalaganga Borewells ERP (live on Vercel) and StrataPulse SRE UI.',
      },
      {
        name: 'Tailwind CSS',
        level: 'Used Directly',
        icon: 'tailwind',
        detail: 'Accessible responsive layouts, contrast tokens, and component systems.',
      },
      {
        name: 'HTML5 & CSS3',
        level: 'Used Directly',
        icon: 'html5',
        detail: 'Semantic landmarks, CSS grid/flexbox, and print-ready invoice stylesheets.',
      },
      {
        name: 'Angular',
        level: 'Working',
        icon: 'angular',
        detail: 'Built Enterprise HR Management frontend views with TypeScript and RxJS.',
      },
    ],
  },
  {
    id: 'Backend',
    title: 'Backend',
    summary: 'Modular REST APIs, authentication, validation, and data-layer integration.',
    items: [
      {
        name: 'Node.js & Express.js',
        level: 'Used Directly',
        icon: 'nodejs',
        detail: 'StrataPulse (Express 5 + SSRF guard), Amrutam Backend, and TaskFlow Pro REST APIs.',
      },
      {
        name: 'Spring Boot 3',
        level: 'Used Directly',
        icon: 'spring',
        detail: 'REST controllers, Spring Data JPA, Hibernate, and bean validation in Enterprise HR.',
      },
      {
        name: 'FastAPI',
        level: 'Working',
        icon: 'python',
        detail: 'Built attendance tracking & MongoDB aggregation analytics API with OpenAPI docs.',
      },
      {
        name: 'REST APIs, Zod & JWT',
        level: 'Used Directly',
        icon: 'nodejs',
        detail: 'OpenAPI contracts, Zod schema checks, bcrypt hashing, and JWT/RBAC auth.',
      },
    ],
  },
  {
    id: 'Databases',
    title: 'Databases',
    summary: 'Relational & analytical databases, schema design, indexing, backups, and diagnostics.',
    items: [
      {
        name: 'MySQL 8.0 & InnoDB',
        level: 'Used Directly',
        icon: 'mysql',
        detail: 'SQL validation, InnoDB Cluster / Router checks, GTID, binlogs, and slow-query review.',
      },
      {
        name: 'PostgreSQL & Supabase',
        level: 'Used Directly',
        icon: 'postgresql',
        detail: 'Prisma schemas, monthly range partitioning, partial/GIN indexes, and production SQL.',
      },
      {
        name: 'MongoDB',
        level: 'Working',
        icon: 'mongodb',
        detail: 'Compound unique indexes for concurrency safety and $setWindowFields aggregations.',
      },
      {
        name: 'ClickHouse',
        level: 'Working',
        icon: 'clickhouse',
        detail: 'Worked alongside MySQL InnoDB environments during Vision Waves DBA internship.',
      },
      {
        name: 'SQLite (WASM) & Redis',
        level: 'Explored',
        icon: 'redis',
        detail: 'In-browser SQLite query benchmarking plus explored Redis/SQL Server/Oracle connectivity.',
      },
    ],
  },
  {
    id: 'Tools',
    title: 'Tools',
    summary: 'Database utilities, Linux servers, containers, CI/CD, and monitoring tools.',
    items: [
      {
        name: 'Git & GitHub',
        level: 'Used Directly',
        icon: 'git',
        detail: 'Version control, branching, documentation, and 40+ public repositories.',
      },
      {
        name: 'MySQL Shell & mysqldump',
        level: 'Used Directly',
        icon: 'database',
        detail: 'Cluster status checks, consistent logical dumps, and isolated restore testing.',
      },
      {
        name: 'Linux / Unix CLI',
        level: 'Used Directly',
        icon: 'linux',
        detail: 'Log inspection, service troubleshooting, and shell validation scripts.',
      },
      {
        name: 'Docker & Compose',
        level: 'Used Directly',
        icon: 'docker',
        detail: 'Containerized backend/database setups across StrataPulse, Amrutam, and internship tasks.',
      },
      {
        name: 'Kubernetes & Jenkins',
        level: 'Working',
        icon: 'kubernetes',
        detail: 'Pod readiness/CrashLoopBackOff diagnostics, k8s/ manifests, and CI/CD smoke checks.',
      },
      {
        name: 'Prometheus & PMM Client',
        level: 'Explored',
        icon: 'cloud',
        detail: 'Explored MySQL monitoring concepts using mysqld_exporter and PMM.',
      },
    ],
  },
];

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: 'Jul 2023 – May 2026',
  },
  {
    degree: 'Diploma',
    field: 'Embedded Systems',
    institution: 'Government Polytechnic College',
    location: 'Nizamabad, Telangana',
    period: 'Jul 2020 – Apr 2023',
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  dateOrScope: string;
  category: 'Cloud & Systems' | 'UI/UX Design';
  note: string;
  verifyUrl?: string;
  isPendingVerification?: boolean;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-cloud-cert',
    title: 'Google Cloud Coursework',
    issuer: 'Google Cloud',
    dateOrScope: 'Course details pending confirmation',
    category: 'Cloud & Systems',
    note: 'Exact badge title, completion year, and verification URL tracked in docs/MISSING.md.',
    isPendingVerification: true,
  },
  {
    id: 'nptel-cloud-computing',
    title: 'Cloud Computing',
    issuer: 'NPTEL',
    dateOrScope: 'Listed on CV · Verification pending',
    category: 'Cloud & Systems',
    note: 'Cloud service models, virtualization, distributed storage, and cloud architecture.',
    isPendingVerification: true,
  },
  {
    id: 'ui-ux-fellowship',
    title: 'UI and UX Fellowship',
    issuer: 'What if Design',
    dateOrScope: 'April 2025',
    category: 'UI/UX Design',
    note: 'Supporting UI/UX specialization covering user flows, wireframing, and Figma prototyping.',
  },
];
