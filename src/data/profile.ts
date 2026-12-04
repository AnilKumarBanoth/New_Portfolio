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
  availabilityStatus: 'Open to Work',
  targetTracks:
    'Database Administrator (DBA) · Database / SQL Engineer · Software / Full-Stack Engineer · UI/UX Designer',
  locations: 'Hyderabad, India · Remote Friendly',
} as const;

export const PERSON = {
  name: 'Banoth Anil Kumar',
  alternateName: 'Anil Kumar Banoth',
  brandMark: 'anil.banoth',
  siteUrl: 'https://anilbanoth.dev',
  location: 'Hyderabad, India',
  remoteNote: 'Remote Friendly',
  statusBadge: 'Open to Opportunities',
  positioningHeadline: 'Building reliable data systems and thoughtful software experiences.',
  supportingDescription:
    'Focused on database engineering, software development, and user-centred interface design.',
  focusAreas: [
    {
      id: 'DBA' as RoleKey,
      title: 'Database & Data Systems',
      summary:
        'MySQL, InnoDB Cluster, GTID, binlogs, ClickHouse, PostgreSQL schemas, and backup verification.',
    },
    {
      id: 'FULL-STACK' as RoleKey,
      title: 'Software Engineering',
      summary:
        'Java Spring Boot, Node.js, FastAPI, React, Next.js, TypeScript, REST APIs, and Docker.',
    },
    {
      id: 'DESIGN' as RoleKey,
      title: 'UI/UX Design with Figma',
      summary:
        'Supporting specialization in user flows, wireframes, component systems, and clickable Figma prototypes.',
    },
  ],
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
  DBA: {
    id: 'DBA',
    label: 'Database & Data Systems',
    shortTag: 'MySQL · InnoDB · ClickHouse · PostgreSQL',
    fullTitle: 'Database Administrator (DBA) & Database / SQL Engineer',
    headline:
      'Keeping relational and analytical databases observable, consistent, and recoverable.',
    intro:
      'Software Trainee (DBA) Intern at Vision Waves Technologies (Jun–Aug 2026) supporting Development, QA, SIT, Demo, and Production environments across MySQL, InnoDB Cluster, GTID, binlogs, ClickHouse, PostgreSQL, backups, Linux, Docker, and Kubernetes.',
    highlights: [
      'Vision Waves Technologies DBA Intern (Jun–Aug 2026)',
      'MySQL InnoDB Cluster · GTID · Binary Logs · Slow-Query Checks',
      'mysqldump & MySQL Shell Backup/Restore · Linux & K8s Health Checks',
    ],
    highlightedSkills: [
      'MySQL & InnoDB',
      'MySQL Shell & mysqldump',
      'InnoDB Cluster & Router',
      'PostgreSQL & Supabase',
      'ClickHouse',
      'GTID & Binary Logs',
    ],
  },
  'FULL-STACK': {
    id: 'FULL-STACK',
    label: 'Software Engineering',
    shortTag: 'Java · Spring Boot · Node.js · FastAPI · React',
    fullTitle: 'Software Engineer / Full-Stack Developer',
    headline:
      'Engineering modular backends, SQL/NoSQL data layers, and responsive web applications.',
    intro:
      'B.Tech CSE graduate (May 2026) building full-stack and backend systems with Next.js, TypeScript, Express, FastAPI, Java Spring Boot, PostgreSQL, MySQL, and MongoDB—backed by Docker and Kubernetes configurations.',
    highlights: [
      'Jalaganga Borewells ERP (Next.js + Supabase PostgreSQL, Live on Vercel)',
      'StrataPulse (Express 5 + PostgreSQL/Prisma + SSRF Guards + K8s)',
      'Amrutam Backend, HROne FastAPI & Spring Boot HR Systems',
    ],
    highlightedSkills: [
      'TypeScript & Node.js',
      'Java & Spring Boot 3',
      'Python & FastAPI',
      'React & Next.js',
      'REST APIs & Auth',
      'Docker & Kubernetes',
    ],
  },
  DESIGN: {
    id: 'DESIGN',
    label: 'UI/UX Design with Figma',
    shortTag: 'Figma · Wireframes · Design Systems · Prototypes',
    fullTitle: 'UI/UX Designer (Supporting Specialization)',
    headline:
      'Translating complex workflows into clear wireframes, component tokens, and Figma prototypes.',
    intro:
      'Supporting specialization backed by the What if Design UI & UX Fellowship (April 2025) and clickable Figma prototypes across fintech (FlowPay), e-commerce (Bloomify, Makeup Kit), and fitness tracking.',
    highlights: [
      'UI and UX Fellowship — What if Design (Apr 2025)',
      'Clickable Figma Prototypes (Bloomify, Fitness App, Makeup Kit)',
      'FlowPay Wallet & Security PIN Interface System',
    ],
    highlightedSkills: [
      'Figma Prototyping',
      'Wireframing & User Flows',
      'Visual Hierarchy & Tokens',
      'Tailwind CSS Implementation',
    ],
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
  tools: string[];
  impact: string;
  pillars: {
    title: string;
    points: string[];
  }[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'vision-waves-trainee',
    role: 'Software Trainee (DBA) Intern',
    company: 'Vision Waves Technologies',
    period: 'Jun – Aug 2026',
    location: 'India · Multi-Environment Operations',
    environments: ['Development', 'QA', 'SIT', 'Demo', 'Production'],
    summary:
      'Supported database and application operations across five lifecycle environments—executing MySQL, InnoDB Cluster, ClickHouse, backup/restore validation, and Linux/Kubernetes server health checks.',
    whatIDid: [
      'Worked with MySQL, InnoDB, InnoDB Cluster, MySQL Router, and Group Replication health checks alongside GTID and binary log inspection.',
      'Authored and executed SQL validation queries (joins, aggregations, schema checks, and transaction verification) across test and staging schemas.',
      'Verified backup and restore workflows using mysqldump and MySQL Shell, checking post-migration row counts and schema consistency.',
      'Observed and supported Linux/Unix server checks, Docker containers, Kubernetes pod readiness/status, Jenkins CI/CD post-deploy checks, and MySQL monitoring concepts (Prometheus exporter / PMM client).',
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
    impact:
      'Built strong operational fundamentals in database consistency, backup verification, replication health, and application-to-database troubleshooting.',
    pillars: [
      {
        title: 'Database Administration & SQL Validation',
        points: [
          'Supported MySQL, InnoDB Cluster, MySQL Router, GTID, and binlog verification checks alongside ClickHouse and PostgreSQL connectivity tasks.',
          'Verified mysqldump and MySQL Shell backup/restore consistency across Development, QA, SIT, Demo, and Production validation workflows.',
        ],
      },
      {
        title: 'Linux, Containers & Monitoring Checks',
        points: [
          'Checked Linux/Unix servers, Docker containers, Kubernetes pod readiness, and Jenkins CI/CD post-deployment smoke validations.',
        ],
      },
    ],
  },
  {
    id: 'btech-cse-degree',
    role: 'B.Tech in Computer Science & Engineering',
    company: 'Lovely Professional University',
    period: 'Jul 2023 – May 2026',
    location: 'Phagwara, Punjab',
    environments: ['DBMS', 'Java & Full-Stack', 'Cloud Foundations'],
    summary:
      'Completed B.Tech in Computer Science and Engineering with core coursework in Database Management Systems, Operating Systems, Software Engineering, and full-stack project development.',
    whatIDid: [
      'Engineered database-backed software applications in PostgreSQL, MySQL, and MongoDB using Java Spring Boot, Node.js/Express, Next.js, and FastAPI.',
      'Completed What if Design UI and UX Fellowship (April 2025) and NPTEL Cloud Computing coursework.',
      'Practiced relational normalization, composite indexing, SQL query tuning, and containerized deployments.',
    ],
    tools: ['Java', 'SQL & DBMS', 'PostgreSQL', 'TypeScript', 'Docker', 'Git & GitHub'],
    impact:
      'Graduated May 2026 with verified public GitHub repositories across database engineering, backend APIs, and full-stack web apps.',
    pillars: [
      {
        title: 'Computer Science & Database Systems Foundation',
        points: [
          'Completed B.Tech CSE (May 2026) building normalized SQL/NoSQL schemas, backend APIs, and full-stack web applications.',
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

export interface HighlightItem {
  id: string;
  tag: string;
  text: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'dba-intern-ops',
    tag: 'DBA Internship',
    text: 'Supported MySQL InnoDB Cluster, GTID, binlog checks, ClickHouse queries, and backup/restore validation across 5 environments at Vision Waves Technologies.',
  },
  {
    id: 'db-backend-projects',
    tag: 'Data & Backend Systems',
    text: 'Built PostgreSQL schemas with range partitioning and composite/GIN indexes, MongoDB unique compound indexes, and SSRF-safe APIs on GitHub.',
  },
  {
    id: 'live-jalaganga-app',
    tag: 'Full-Stack Shipped',
    text: 'Shipped Jalaganga Borewells ERP (Next.js + Supabase PostgreSQL + offline fallback) live on Vercel replacing three disconnected manual forms.',
  },
];

export interface SkillGroup {
  id:
    | 'Databases & Data Systems'
    | 'Backend & APIs'
    | 'Frontend Engineering'
    | 'UI/UX Design (Figma)'
    | 'Cloud, Linux & DevOps';
  title: string;
  roleRelevance: RoleKey[];
  summary: string;
  items: SkillNode[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'Databases & Data Systems',
    title: 'Databases & Data Systems',
    roleRelevance: ['DBA', 'FULL-STACK'],
    summary:
      'Relational and analytical databases, backup/restore checks, SQL validation, and schema indexing.',
    items: [
      {
        name: 'MySQL & InnoDB',
        level: 'Used Directly',
        icon: 'mysql',
        detail: 'Used directly during DBA internship for SQL validation, error/slow-query log checks, and table diagnostics.',
      },
      {
        name: 'MySQL Shell & mysqldump',
        level: 'Used Directly',
        icon: 'database',
        detail: 'Used for logical backups, isolated schema restore checks, and row-count validation.',
      },
      {
        name: 'PostgreSQL & Supabase',
        level: 'Used Directly',
        icon: 'postgresql',
        detail: 'Used directly in Jalaganga ERP, StrataPulse (Prisma), and Amrutam (range partitioning, composite & GIN indexes).',
      },
      {
        name: 'InnoDB Cluster, GTID & Binlogs',
        level: 'Working',
        icon: 'mysql',
        detail: 'Supported cluster health checks, MySQL Router status, GTID verification, and binary log inspection concepts.',
      },
      {
        name: 'ClickHouse',
        level: 'Working',
        icon: 'clickhouse',
        detail: 'Worked alongside MySQL InnoDB environments during Vision Waves Technologies internship.',
      },
      {
        name: 'MongoDB',
        level: 'Working',
        icon: 'mongodb',
        detail: 'Built compound unique indexes, aggregation pipelines ($setWindowFields), and Mongoose schemas in GitHub projects.',
      },
      {
        name: 'Prometheus / PMM, SQL Server, Oracle, Redis',
        level: 'Explored',
        icon: 'redis',
        detail: 'Explored MySQL monitoring concepts (Prometheus exporter / PMM client) and routine connectivity checks.',
      },
    ],
  },
  {
    id: 'Backend & APIs',
    title: 'Backend & APIs',
    roleRelevance: ['FULL-STACK', 'DBA'],
    summary: 'Typed REST APIs, input validation, authentication boundaries, and database integration.',
    items: [
      {
        name: 'Node.js & Express.js',
        level: 'Used Directly',
        icon: 'nodejs',
        detail: 'Built StrataPulse (Express 5 + Zod + JWT/RBAC), Amrutam Telemedicine Backend, and TaskFlow Pro.',
      },
      {
        name: 'Java & Spring Boot 3',
        level: 'Used Directly',
        icon: 'java',
        detail: 'Built Enterprise HR Management REST APIs using Spring Data JPA, Hibernate, and DTO validation.',
      },
      {
        name: 'Python & FastAPI',
        level: 'Working',
        icon: 'python',
        detail: 'Built HROne Attendance & Analytics FastAPI service plus Python validation scripts during internship.',
      },
      {
        name: 'REST APIs, OpenAPI & Security',
        level: 'Working',
        icon: 'spring',
        detail: 'OpenAPI 3.0.3 specs, bcrypt/JWT auth isolation, and private-CIDR SSRF probe validation.',
      },
    ],
  },
  {
    id: 'Frontend Engineering',
    title: 'Frontend Engineering',
    roleRelevance: ['FULL-STACK', 'DESIGN'],
    summary: 'Responsive web interfaces connected cleanly to SQL and REST backends.',
    items: [
      {
        name: 'React.js & TypeScript',
        level: 'Used Directly',
        icon: 'react',
        detail: 'Built interactive SPAs, dashboards, and client-side SQLite WASM tools with strict TypeScript.',
      },
      {
        name: 'Next.js (App Router)',
        level: 'Used Directly',
        icon: 'nextjs',
        detail: 'Used in Jalaganga Borewells ERP (live on Vercel) and StrataPulse SRE UI.',
      },
      {
        name: 'Tailwind CSS & HTML5/CSS3',
        level: 'Used Directly',
        icon: 'tailwind',
        detail: 'Responsive layouts, accessible focus states, and clean component styling.',
      },
      {
        name: 'Angular & RxJS',
        level: 'Working',
        icon: 'angular',
        detail: 'Built Enterprise HR CRUD views paired with Spring Boot REST endpoints.',
      },
    ],
  },
  {
    id: 'UI/UX Design (Figma)',
    title: 'UI/UX Design (Figma)',
    roleRelevance: ['DESIGN', 'FULL-STACK'],
    summary: 'Supporting specialization in wireframing, visual hierarchy, and interactive Figma prototypes.',
    items: [
      {
        name: 'Figma & Interactive Prototyping',
        level: 'Used Directly',
        icon: 'figma',
        detail: 'Created clickable Figma prototypes (Bloomify, Fitness App, Makeup Kit) and FlowPay wallet screens.',
      },
      {
        name: 'Wireframing & Visual Hierarchy',
        level: 'Used Directly',
        icon: 'figma',
        detail: 'Structured user journeys from low-fidelity wireframes to consistent token-based UI layouts.',
      },
      {
        name: 'Design Systems & Accessibility',
        level: 'Working',
        icon: 'tailwind',
        detail: 'Typography, spacing, color contrast, and responsive grid alignment.',
      },
    ],
  },
  {
    id: 'Cloud, Linux & DevOps',
    title: 'Cloud, Linux & DevOps',
    roleRelevance: ['DBA', 'FULL-STACK'],
    summary: 'Server health checks, container workflows, Kubernetes troubleshooting concepts, and CI/CD.',
    items: [
      {
        name: 'Linux / Unix & Shell',
        level: 'Used Directly',
        icon: 'linux',
        detail: 'Used during DBA internship for log inspection, service checks, and shell automation.',
      },
      {
        name: 'Docker & Docker Compose',
        level: 'Used Directly',
        icon: 'docker',
        detail: 'Containerized multi-service backends and databases across GitHub projects and internship tasks.',
      },
      {
        name: 'Kubernetes',
        level: 'Working',
        icon: 'kubernetes',
        detail: 'Checked pod health, readiness probes, CrashLoopBackOff/Terminating states, and repo k8s/ manifests.',
      },
      {
        name: 'Jenkins CI/CD',
        level: 'Working',
        icon: 'jenkins',
        detail: 'Supported post-deployment database and application smoke checks after pipeline runs.',
      },
      {
        name: 'AWS RDS, Azure DB & Terraform',
        level: 'Explored',
        icon: 'cloud',
        detail: 'Explored managed DB connectivity checks, Terraform IaC configs in repos, and NPTEL Cloud Computing.',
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
    id: 'ui-ux-fellowship',
    title: 'UI and UX Fellowship',
    issuer: 'What if Design',
    dateOrScope: 'April 2025',
    category: 'UI/UX Design',
    note: 'End-to-end product thinking balancing user desirability, technical feasibility, and clarity.',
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
    id: 'google-cloud-cert',
    title: 'Google Cloud Coursework',
    issuer: 'Google Cloud',
    dateOrScope: 'Course details pending confirmation',
    category: 'Cloud & Systems',
    note: 'Exact badge title, year, and verification URL flagged in docs/MISSING.md for confirmation.',
    isPendingVerification: true,
  },
];
