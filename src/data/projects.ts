export type ProjectCategory = 'Database & Backend' | 'Full-Stack';

export type ProjectStatus =
  | 'Live Application'
  | 'GitHub Project'
  | 'Personal Project';

export type ProjectVisualKind =
  | 'jalaganga-erp'
  | 'stratapulse'
  | 'amrutam-backend'
  | 'hrone-api'
  | 'enterprise-hr'
  | 'taskflow-pro';

export interface CaseStudyDiagramNode {
  label: string;
  sublabel: string;
}

export interface ProjectGallerySlot {
  label: string;
  assetPath: string;
  alt: string;
  hint: string;
}

export interface ProjectProofSpec {
  modeLabel: string;
  proofTitle: string;
  screenshotSlotPath: string;
  apiJsonSnippet: string;
  schemaErdLines: string[];
  verificationNote: string;
}

export interface ProjectVisualMedia {
  primaryUrl: string;
  primaryAlt: string;
  primaryBadge: string;
  secondaryUrl?: string;
  secondaryAlt?: string;
  secondaryBadge?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  tags: string[];
  featured: boolean;
  year: string;
  originNote: string;
  visualKind: ProjectVisualKind;
  visualMedia: ProjectVisualMedia;
  problem: string;
  role: string;
  process: string[];
  contribution: string;
  databaseImplementation: string;
  decisions: string[];
  challenges: string;
  learned: string;
  result: string;
  outcome: string;
  technologies: string[];
  architectureSteps: CaseStudyDiagramNode[];
  assetFolder: string;
  gallerySlots: ProjectGallerySlot[];
  githubRepo: string;
  repoSlug: string;
  githubUrl: string;
  liveUrl?: string;
  metricsPreview: { label: string; value: string }[];
  engineeringMetrics: string[];
  codeArtifactTitle: string;
  codeArtifactLanguage: string;
  codeArtifactSnippet: string;
  proofSpec: ProjectProofSpec;
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'jalaganga-borewells-erp',
    title: 'Jalaganga Borewells ERP (Borewell Master)',
    subtitle:
      'Problem: Borewell contractors relied on 3 error-prone forms for points, crew payroll, and daily expenses.',
    category: 'Full-Stack',
    status: 'Live Application',
    tags: ['Full-Stack', 'PostgreSQL', 'Next.js'],
    featured: true,
    year: '2026',
    originNote: 'Live Vercel Deployment · GitHub Source Inspected',
    visualKind: 'jalaganga-erp',
    visualMedia: {
      primaryUrl: '/images/projects/borewell-master/borewell-3d-dashboard.jpg',
      primaryAlt: '3D studio dashboard illustration representing Borewell Master business calculations, ledger cards, and PostgreSQL storage',
      primaryBadge: '3D Dashboard Concept',
      secondaryUrl: '/images/projects/borewell-master/live-app-screenshot.png',
      secondaryAlt: 'Live application screenshot captured from jalaganga-borewells-management-p2cv.vercel.app showing Borewell Master enterprise sign-in and demo tiers',
      secondaryBadge: 'Live App Screenshot',
    },
    problem:
      'Borewell drilling contractors relied on three separate forms and paper ledgers for drilling points, casing rates, crew advances, and daily expenses—causing billing errors and lost partial payment records.',
    role: 'End-to-End Developer (Database Schema, Calculation Engine, Frontend & Deployment)',
    process: [
      'Designed normalized PostgreSQL tables in database/schema.sql covering business_settings, customers, projects, expenses, workers, and payments.',
      'Built a decoupled Zod-validated calculation engine handling 15-ft drilling rods, 7"/10" casing rates, OB charges, and crew advances.',
      'Added browser-persistent offline fallback alongside Recharts financial analytics and printable invoice views, deployed live on Vercel.',
    ],
    contribution:
      'Engineered the PostgreSQL/Supabase schema, decoupled TypeScript calculation logic, Next.js App Router views, offline persistence fallback, and Vercel production deployment.',
    databaseImplementation:
      'PostgreSQL schema (database/schema.sql) with UUID settings, foreign-linked customer/project/expense tables, append-only payment logs, and automatic browser offline fallback.',
    decisions: [
      'Isolated drilling and casing math into pure Zod-validated functions so browser offline mode and Supabase server writes stay 100% consistent.',
      'Modeled partial payments as append-only records rather than overwriting a single paid total, preserving auditability.',
      'Included local persistence fallback because drilling sites operate in low-connectivity rural regions.',
    ],
    challenges:
      'Keeping state reliable when field operators lose mobile data mid-entry while still providing evaluators instant zero-login access.',
    learned:
      'Domain math must live in deterministic, testable validation layers, and append-only financial logs prevent silent data corruption during retries.',
    result:
      'Unified three disconnected Google Forms/paper ledgers into one live full-stack ERP handling points, expenses, crew, and printable invoices.',
    outcome:
      'Live on Vercel and verified on GitHub (AnilKumarBanoth/jalaganga-borewells-management).',
    technologies: [
      'Next.js 14',
      'TypeScript',
      'Supabase PostgreSQL',
      'Zod',
      'Tailwind CSS',
      'Recharts',
    ],
    architectureSteps: [
      { label: 'Next.js 14 UI', sublabel: 'Projects · Expenses · Crew' },
      { label: 'Zod Domain Math', sublabel: '15ft Rods · 7"/10" Casing' },
      { label: 'Offline Fallback', sublabel: 'Browser Persistence' },
      { label: 'Supabase Postgres', sublabel: 'database/schema.sql' },
    ],
    assetFolder: '/assets/projects/jalaganga-borewells-erp/',
    gallerySlots: [
      {
        label: 'Live Deployment Capture (Vercel)',
        assetPath: '/images/projects/borewell-master/live-app-screenshot.png',
        alt: 'Genuine live application screenshot from jalaganga-borewells-management-p2cv.vercel.app',
        hint: 'Captured live from Vercel deployment',
      },
      {
        label: 'Borewell Stratum & PostgreSQL Visual',
        assetPath: '/images/projects/jalaganga-erp.jpg',
        alt: '3D architectural illustration of borewell drilling strata and turquoise aquifer database storage',
        hint: '3D conceptual project illustration',
      },
    ],
    githubRepo: 'jalaganga-borewells-management',
    repoSlug: 'jalaganga-borewells-management',
    githubUrl: 'https://github.com/AnilKumarBanoth/jalaganga-borewells-management',
    liveUrl: 'https://jalaganga-borewells-management-p2cv.vercel.app',
    metricsPreview: [
      { label: 'Scope', value: '3 Forms → 1' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Status', value: 'Live Vercel' },
    ],
    engineeringMetrics: [
      'Replaced 3 separate manual forms with 1 live Next.js + PostgreSQL application',
      'Built deterministic Zod billing calculations for 15-ft drilling rods and 7"/10" casings',
      'Added browser offline fallback and append-only partial payment logs deployed on Vercel',
    ],
    codeArtifactTitle: 'database/schema.sql (Excerpt from Repo)',
    codeArtifactLanguage: 'sql',
    codeArtifactSnippet: `CREATE TABLE IF NOT EXISTS business_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  default_rod_length INT DEFAULT 15,
  default_depth_rate DECIMAL(10, 2) DEFAULT 85.00,
  default_casing_rate7 DECIMAL(10, 2) DEFAULT 340.00,
  default_casing_rate10 DECIMAL(10, 2) DEFAULT 590.00
);`,
    proofSpec: {
      modeLabel: 'Live Full-Stack ERP',
      proofTitle: 'PostgreSQL Schema & Offline Sync Architecture',
      screenshotSlotPath: '/assets/projects/jalaganga-borewells-erp/calculator.webp',
      apiJsonSnippet: `{ "repo": "jalaganga-borewells-management", "db": "Supabase PostgreSQL", "live": "Vercel" }`,
      schemaErdLines: [
        'customers (1) --< projects (N)',
        'projects (1) --< expenses (N) | payments (N)',
      ],
      verificationNote: 'Inspected GitHub repo database/schema.sql & live Vercel deployment.',
    },
  },
  {
    slug: 'stratapulse-reliability-platform',
    title: 'StrataPulse — Service Reliability & Incident Platform',
    subtitle:
      'Problem: Microservice teams needed unified health probing, incident timelines, and SSRF protection against private IPs.',
    category: 'Database & Backend',
    status: 'GitHub Project',
    tags: ['Database & Backend', 'PostgreSQL', 'Prisma', 'K8s'],
    featured: true,
    year: '2026',
    originNote: 'Inspected GitHub Repo · AnilKumarBanoth/stratapulse',
    visualKind: 'stratapulse',
    visualMedia: {
      primaryUrl: '/images/projects/stratapulse/stratapulse-3d.jpg',
      primaryAlt: '3D illustration of 3-node server monitoring cluster displaying live telemetry waveforms for StrataPulse reliability platform',
      primaryBadge: '3D Infrastructure Illustration',
    },
    problem:
      'Service reliability teams need unified synthetic HTTP health probing, SEV1–SEV4 incident tracking, RBAC audit trails, and protection against SSRF probing internal cloud metadata endpoints.',
    role: 'Backend, Database Schema & Full-Stack Builder',
    process: [
      'Authored 7 normalized PostgreSQL/Prisma models (User, RefreshToken, Service, MonitorCheck, Incident, IncidentUpdate, AlertRule, AuditLog) with targeted composite indexes.',
      'Built an Express 5 REST API with Zod validation, JWT + RBAC roles (ADMIN, ENGINEER, VIEWER), and DNS-resolved private CIDR SSRF filtering.',
      'Connected a Next.js 15 SRE dashboard, OpenAPI 3.0.3 docs, Docker Compose, Kubernetes manifests (k8s/), and Terraform definitions (infra/).',
    ],
    contribution:
      'Designed the Prisma/PostgreSQL schema, Express 5 API with SSRF probe guardrails, Next.js 15 dashboard, and Docker/Kubernetes/Terraform repository setup.',
    databaseImplementation:
      'PostgreSQL 16 via Prisma 6 featuring UUID primary keys, relational audit trails, and composite indexes including @@index([serviceId, checkedAt]) and @@index([status, env]).',
    decisions: [
      'Pre-resolved DNS A/AAAA records before dialing synthetic probes to block loopback, RFC1918, and 169.254.169.254 metadata ranges.',
      'Indexed MonitorCheck on (serviceId, checkedAt) so time-ordered latency sparklines avoid full-table scans.',
      'Enforced immutable AuditLog records and three-tier RBAC boundaries.',
    ],
    challenges:
      'Preventing SSRF bypasses via DNS rebinding or redirects while keeping probe validation fast and testable with Vitest/Supertest.',
    learned:
      'Composite index column order directly determines query scan efficiency, and egress SSRF protection requires IP validation after DNS resolution rather than naive string checks.',
    result:
      'Delivered a structured full-stack observability codebase with OpenAPI 3.0.3 docs, Vitest/Supertest integration tests, and K8s/Terraform configs.',
    outcome:
      'Verified repository structure on GitHub (AnilKumarBanoth/stratapulse).',
    technologies: ['PostgreSQL 16', 'Prisma 6', 'Express 5', 'Next.js 15', 'TypeScript', 'Docker & K8s'],
    architectureSteps: [
      { label: 'Next.js 15 UI', sublabel: 'Status · Incidents · SRE' },
      { label: 'Express 5 API', sublabel: 'SSRF Guard + RBAC' },
      { label: 'PostgreSQL 16', sublabel: 'Prisma · Composite Indexes' },
      { label: 'Docker / K8s', sublabel: 'Compose · k8s/ · infra/' },
    ],
    assetFolder: '/assets/projects/stratapulse/',
    gallerySlots: [
      {
        label: '3D Telemetry Cluster Artwork',
        assetPath: '/images/projects/stratapulse/stratapulse-3d.jpg',
        alt: 'StrataPulse 3D cluster telemetry artwork',
        hint: '3D infrastructure illustration paired with Prisma schema',
      },
      {
        label: 'Incident Timeline & Audit UI Capture',
        assetPath: '/assets/projects/stratapulse/incident-audit.webp',
        alt: 'StrataPulse incident timeline and audit log screen',
        hint: 'Add screenshot at public/assets/projects/stratapulse/incident-audit.webp',
      },
    ],
    githubRepo: 'stratapulse',
    repoSlug: 'stratapulse',
    githubUrl: 'https://github.com/AnilKumarBanoth/stratapulse',
    metricsPreview: [
      { label: 'PG Models', value: '8 Models' },
      { label: 'Security', value: 'SSRF CIDR' },
      { label: 'Infra', value: 'Docker · K8s' },
    ],
    engineeringMetrics: [
      'Designed 8 relational PostgreSQL/Prisma models with composite indexes on (serviceId, checkedAt)',
      'Enforced DNS-resolved private CIDR SSRF filtering and 3-tier RBAC in Express 5',
      'Added OpenAPI 3.0.3 documentation, Vitest/Supertest checks, Docker Compose, and k8s/ manifests',
    ],
    codeArtifactTitle: 'backend/prisma/schema.prisma (Excerpt)',
    codeArtifactLanguage: 'prisma',
    codeArtifactSnippet: `model MonitorCheck {
  id        String   @id @default(uuid()) @db.Uuid
  serviceId String   @db.Uuid
  ok        Boolean
  checkedAt DateTime @default(now())
  @@index([serviceId, checkedAt])
}`,
    proofSpec: {
      modeLabel: 'Database & Backend Platform',
      proofTitle: 'Prisma Relational Schema & SSRF Egress Guard',
      screenshotSlotPath: '/assets/projects/stratapulse/command-center.webp',
      apiJsonSnippet: `{ "api": "/api/docs (OpenAPI 3.0.3)", "db": "PostgreSQL 16 + Prisma 6" }`,
      schemaErdLines: [
        'User --< Service --< MonitorCheck (indexed)',
        'Service --< Incident --< IncidentUpdate / AuditLog',
      ],
      verificationNote: 'Inspected GitHub repo backend/prisma/schema.prisma, k8s/, and README.md.',
    },
  },
  {
    slug: 'amrutam-telemedicine-backend',
    title: 'Amrutam Telemedicine Backend',
    subtitle:
      'Problem: High-volume clinical booking and audit tables degrade without date partitioning and selective indexes.',
    category: 'Database & Backend',
    status: 'GitHub Project',
    tags: ['Database & Backend', 'PostgreSQL', 'Partitioning', 'K8s'],
    featured: true,
    year: '2026',
    originNote: 'Inspected GitHub Repo · AnilKumarBanoth/amrutam-telemedicine-backend',
    visualKind: 'amrutam-backend',
    visualMedia: {
      primaryUrl: '/images/projects/amrutam-partitioning-3d.jpg',
      primaryAlt: '3D studio illustration of four PostgreSQL monthly range partition slabs with an etched clinical symbol and faceted B-tree/GIN index crystal prism',
      primaryBadge: '3D Partitioning Visual',
      secondaryUrl: '/images/repos/telemedicine-api.jpg',
      secondaryAlt: 'Amrutam Telemedicine REST endpoint and slot concurrency specification card',
      secondaryBadge: 'REST API Spec Card',
    },
    problem:
      'High-volume consultation and audit log workloads degrade quickly if all historical rows live in unpartitioned tables or lack targeted partial and faceted indexes.',
    role: 'Backend & Database Architecture Builder',
    process: [
      'Structured modular SQL scripts in sql/ (01_schema.sql, 02_partitioning.sql, 03_indexes_and_constraints.sql, 04_seed_data.sql).',
      'Implemented monthly PostgreSQL range partitions for consultations and audit_logs alongside default fallback partitions.',
      'Added partial slot indexes (WHERE status = AVAILABLE), composite doctor search indexes, GIN language array indexes, and Jest test suites.',
    ],
    contribution:
      'Authored the PostgreSQL partitioning and indexing SQL scripts, TypeScript backend services, Jest test configuration, and Docker/Kubernetes/Terraform deployment files.',
    databaseImplementation:
      'PostgreSQL range partitioning by month (consultations_2026_10/11/12 + default), partial B-tree index on available slots, composite faceted index, and GIN index on doctor languages.',
    decisions: [
      'Used monthly range partitioning on consultations and audit_logs so archival/retention stays fast without locking hot partitions.',
      'Added partial indexing (WHERE status = \'AVAILABLE\') to shrink index size for booking slot lookups.',
      'Used PostgreSQL GIN indexing for multi-language array filtering.',
    ],
    challenges:
      'Balancing read-heavy faceted doctor discovery queries with write-heavy consultation and audit event tables.',
    learned:
      'Table partitioning, partial indexes, and specialized index types (GIN vs B-tree) are essential tools when designing schemas for sustained growth.',
    result:
      'Published clean backend & SQL architecture repository complete with sql/, docker/, k8s/, terraform/, and tests/.',
    outcome:
      'Inspected directly on GitHub (AnilKumarBanoth/amrutam-telemedicine-backend).',
    technologies: ['PostgreSQL', 'SQL Partitioning', 'Node.js 22', 'TypeScript', 'Jest', 'Docker & K8s'],
    architectureSteps: [
      { label: '01_schema.sql', sublabel: 'Core Relational Tables' },
      { label: '02_partitioning', sublabel: 'Monthly Range Partitions' },
      { label: '03_indexes.sql', sublabel: 'Partial + Composite + GIN' },
      { label: 'Node API + K8s', sublabel: 'Jest · Docker · Terraform' },
    ],
    assetFolder: '/assets/projects/amrutam-telemedicine-backend/',
    gallerySlots: [
      {
        label: 'SQL Partitioning & Indexing Scripts',
        assetPath: '/assets/projects/amrutam-telemedicine-backend/schema.webp',
        alt: 'Amrutam Telemedicine PostgreSQL partitioning and index design',
        hint: 'Add SQL output capture at public/assets/projects/amrutam-telemedicine-backend/schema.webp',
      },
    ],
    githubRepo: 'amrutam-telemedicine-backend',
    repoSlug: 'amrutam-telemedicine-backend',
    githubUrl: 'https://github.com/AnilKumarBanoth/amrutam-telemedicine-backend',
    metricsPreview: [
      { label: 'SQL Layer', value: 'Partitioned' },
      { label: 'Indexes', value: 'Partial · GIN' },
      { label: 'Tests', value: 'Jest Suite' },
    ],
    engineeringMetrics: [
      'Structured modular PostgreSQL scripts with monthly range partitions in sql/02_partitioning.sql',
      'Added partial slot indexes (WHERE status = AVAILABLE), composite indexes, and GIN language array indexes',
      'Paired Node.js/TypeScript API with Jest tests, Docker, Kubernetes, and Terraform configs',
    ],
    codeArtifactTitle: 'sql/02_partitioning.sql & 03_indexes_and_constraints.sql',
    codeArtifactLanguage: 'sql',
    codeArtifactSnippet: `CREATE TABLE IF NOT EXISTS consultations_2026_10 PARTITION OF consultations
  FOR VALUES FROM ('2026-10-01 00:00:00+00') TO ('2026-11-01 00:00:00+00');

CREATE INDEX IF NOT EXISTS idx_slots_available
  ON availability_slots (doctor_id, start_time) WHERE status = 'AVAILABLE';
CREATE INDEX IF NOT EXISTS idx_doctors_languages
  ON doctors USING GIN (languages);`,
    proofSpec: {
      modeLabel: 'PostgreSQL Architecture Repo',
      proofTitle: 'Partitioned Schema & Multi-Index Strategy',
      screenshotSlotPath: '/assets/projects/amrutam-telemedicine-backend/schema.webp',
      apiJsonSnippet: `{ "sqlScripts": ["01_schema.sql", "02_partitioning.sql", "03_indexes_and_constraints.sql", "04_seed_data.sql"] }`,
      schemaErdLines: [
        'consultations -> monthly range partitions (default fallback)',
        'availability_slots -> partial index WHERE status = AVAILABLE',
      ],
      verificationNote: 'Inspected GitHub repo sql/ directory and README.md.',
    },
  },
  {
    slug: 'hrone-attendance-analytics-api',
    title: 'HROne Employee Attendance & Analytics API',
    subtitle:
      'Problem: Attendance APIs suffer duplicate punch-in race conditions and slow sorting without compound MongoDB indexes.',
    category: 'Database & Backend',
    status: 'GitHub Project',
    tags: ['Database & Backend', 'Python', 'FastAPI', 'MongoDB'],
    featured: false,
    year: '2026',
    originNote: 'Inspected GitHub Repo · AnilKumarBanoth/hrone-attendance-api',
    visualKind: 'hrone-api',
    visualMedia: {
      primaryUrl: '/images/projects/hrone-attendance-3d.jpg',
      primaryAlt: '3D illustration of brushed-steel attendance chronometer ring beside a glowing teal unique-key crystal representing MongoDB compound uniqueness',
      primaryBadge: '3D Concurrency Visual',
      secondaryUrl: '/images/repos/python-attendance.jpg',
      secondaryAlt: 'HROne FastAPI shift engine and UTC normalization summary card',
      secondaryBadge: 'FastAPI Service Card',
    },
    problem:
      'Attendance APIs face race conditions on concurrent punch-in requests, timezone/overnight shift bugs, and slow in-memory sorts when computing leaderboards and 7-day moving averages.',
    role: 'Backend & Database Engineer (Python / MongoDB)',
    process: [
      'Documented starter code defects in REVIEW.md covering grace periods, time zones, overnight shifts, rounding rules, and race conditions.',
      'Created targeted MongoDB indexes documented in DECISIONS.md, including unique compound index {emp_code, date} and {date, emp_code}.',
      'Built FastAPI endpoints backed by MongoDB aggregation pipelines ($setWindowFields with $rank) and OpenAPI Swagger documentation.',
    ],
    contribution:
      'Implemented FastAPI routes, MongoDB index creation at startup, aggregation analytics pipelines, and engineering architecture documentation (DATA_MODEL.md, DECISIONS.md, REVIEW.md).',
    databaseImplementation:
      'MongoDB collections (employees, attendance_logs) with startup compound indexes: unique {emp_code, date} enforcing atomic punch-in uniqueness via DuplicateKeyError -> HTTP 409, plus {date, emp_code} for paginated range scans.',
    decisions: [
      'Relied on WiredTiger unique compound index {emp_code, date} to resolve concurrent punch-in race conditions atomically instead of fragile application-level locks.',
      'Rejected indexing attendance_logs.status alone because low cardinality adds write overhead without selective read speedup.',
      'Kept calendar dates as YYYY-MM-DD strings and timestamps as UTC BSON datetimes per DATA_MODEL.md.',
    ],
    challenges:
      'Handling concurrent duplicate requests, standard competition ranking ties (1, 2, 2, 4), and IST-to-UTC API boundary conversions cleanly.',
    learned:
      'Database unique constraints solve concurrency races more reliably than read-then-write application checks, and low-selectivity indexes can hurt writes.',
    result:
      'Delivered a documented FastAPI + MongoDB attendance service with Swagger UI (/docs), seed script, and explicit index design notes.',
    outcome:
      'Verified on GitHub (AnilKumarBanoth/hrone-attendance-api).',
    technologies: ['Python 3.11', 'FastAPI', 'MongoDB', 'OpenAPI', 'Aggregation Pipelines'],
    architectureSteps: [
      { label: 'FastAPI + OpenAPI', sublabel: 'Swagger /docs Contract' },
      { label: 'Startup Indexes', sublabel: 'Unique {emp_code, date}' },
      { label: 'Race Guard', sublabel: 'DuplicateKeyError → 409' },
      { label: 'Analytics Pipeline', sublabel: '$setWindowFields · $rank' },
    ],
    assetFolder: '/assets/projects/hrone-attendance-api/',
    gallerySlots: [
      {
        label: 'FastAPI Swagger UI & Pipeline',
        assetPath: '/assets/projects/hrone-attendance-api/swagger.webp',
        alt: 'HROne Attendance FastAPI Swagger documentation',
        hint: 'Add Swagger UI screenshot at public/assets/projects/hrone-attendance-api/swagger.webp',
      },
    ],
    githubRepo: 'hrone-attendance-api',
    repoSlug: 'hrone-attendance-api',
    githubUrl: 'https://github.com/AnilKumarBanoth/hrone-attendance-api',
    metricsPreview: [
      { label: 'Framework', value: 'FastAPI' },
      { label: 'Database', value: 'MongoDB 6' },
      { label: 'Concurrency', value: 'Unique Index' },
    ],
    engineeringMetrics: [
      'Prevented concurrent punch-in race conditions atomically via unique compound index {emp_code, date}',
      'Implemented MongoDB $setWindowFields competition ranking and 7-day moving average pipelines',
      'Documented schema contracts, defect review, and index tradeoffs in DATA_MODEL.md & DECISIONS.md',
    ],
    codeArtifactTitle: 'DECISIONS.md — Compound Index & Race Handling',
    codeArtifactLanguage: 'text',
    codeArtifactSnippet: `attendance_logs.{emp_code, date} (unique compound):
  Enforces one-record-per-day constraint atomically in WiredTiger;
  concurrent punch-in throws DuplicateKeyError -> mapped to HTTP 409.
attendance_logs.{date, emp_code}:
  Backs paginated range queries without in-memory sorting.`,
    proofSpec: {
      modeLabel: 'Python + MongoDB API',
      proofTitle: 'Atomic Compound Indexing & Aggregation Analytics',
      screenshotSlotPath: '/assets/projects/hrone-attendance-api/swagger.webp',
      apiJsonSnippet: `{ "collections": ["employees", "attendance_logs"], "docs": "openapi.yaml" }`,
      schemaErdLines: [
        'employees.emp_code (unique) --< attendance_logs.{emp_code, date} (unique)',
      ],
      verificationNote: 'Inspected GitHub repo DATA_MODEL.md, DECISIONS.md, and README.md.',
    },
  },
  {
    slug: 'enterprise-hr-management',
    title: 'Enterprise HR Management System',
    subtitle:
      'Problem: Enterprise employee directories need server-side schema enforcement across local dev and SQL production databases.',
    category: 'Full-Stack',
    status: 'GitHub Project',
    tags: ['Full-Stack', 'Java', 'Spring Boot', 'MySQL / PG'],
    featured: false,
    year: '2026',
    originNote: 'Inspected GitHub Repo · AnilKumarBanoth/hr-management-system',
    visualKind: 'enterprise-hr',
    visualMedia: {
      primaryUrl: '/images/projects/employee-management/enterprise-hr-3d.jpg',
      primaryAlt: '3D architectural directory grid connected with copper relational links to three metallic SQL database cylinders representing Enterprise HR Management',
      primaryBadge: '3D Enterprise Architecture',
    },
    problem:
      'Enterprise employee directory applications require consistent server-side schema validation before SQL writes while supporting both quick local development and MySQL/PostgreSQL deployments.',
    role: 'Java Backend & Angular Full-Stack Developer',
    process: [
      'Built Spring Boot 3 REST controllers, Spring Validation annotations, and Spring Data JPA repositories in hr-backend/.',
      'Configured environment profiles supporting H2 for rapid local testing alongside MySQL and PostgreSQL.',
      'Implemented the Angular + TypeScript + RxJS CRUD web interface in hr-frontend/.',
    ],
    contribution:
      'Developed the Java Spring Boot REST API, JPA entity persistence layer, multi-database configuration profiles, and Angular employee CRUD views.',
    databaseImplementation:
      'Spring Data JPA + Hibernate relational mapping configurable across H2, MySQL, and PostgreSQL with Spring Validation DTO checks prior to SQL commits.',
    decisions: [
      'Separated H2 development profile from MySQL/PostgreSQL target datasources to keep local iteration fast without altering JPA contracts.',
      'Enforced Spring Validation constraints at controller boundaries before reaching Hibernate persistence.',
    ],
    challenges:
      'Maintaining clean DTO validation parity between Angular reactive forms and Java Spring Boot entities across database dialects.',
    learned:
      'Strict validation at API boundaries and profile-isolated datasource configs simplify switching between local test databases and relational servers.',
    result:
      'Delivered a modular Java + Angular HR directory system ready for MySQL or PostgreSQL deployment.',
    outcome:
      'Verified on GitHub (AnilKumarBanoth/hr-management-system).',
    technologies: ['Java', 'Spring Boot 3', 'Spring Data JPA', 'Angular', 'MySQL / PostgreSQL'],
    architectureSteps: [
      { label: 'Angular + RxJS', sublabel: 'hr-frontend/ CRUD UI' },
      { label: 'Spring Boot 3', sublabel: 'REST + Validation' },
      { label: 'Spring Data JPA', sublabel: 'Hibernate ORM' },
      { label: 'MySQL / Postgres', sublabel: 'H2 Dev Profile' },
    ],
    assetFolder: '/assets/projects/enterprise-hr/',
    gallerySlots: [
      {
        label: 'Employee Directory Interface',
        assetPath: '/assets/projects/enterprise-hr/directory.webp',
        alt: 'Enterprise HR Angular employee table and form',
        hint: 'Add screenshot at public/assets/projects/enterprise-hr/directory.webp',
      },
    ],
    githubRepo: 'hr-management-system',
    repoSlug: 'hr-management-system',
    githubUrl: 'https://github.com/AnilKumarBanoth/hr-management-system',
    metricsPreview: [
      { label: 'Backend', value: 'Spring Boot 3' },
      { label: 'Frontend', value: 'Angular TS' },
      { label: 'Databases', value: 'MySQL · PG · H2' },
    ],
    engineeringMetrics: [
      'Built Spring Boot 3 REST controllers with Spring Data JPA and DTO validation before SQL writes',
      'Configured environment profiles switching cleanly across H2, MySQL, and PostgreSQL',
      'Paired backend with an Angular + TypeScript + RxJS CRUD web interface',
    ],
    codeArtifactTitle: 'Repository Structure (hr-management-system)',
    codeArtifactLanguage: 'text',
    codeArtifactSnippet: `hr-management-system/
├── hr-backend/   # Spring Boot 3, JPA, Hibernate, Spring Validation
└── hr-frontend/  # Angular, TypeScript, RxJS Web Application`,
    proofSpec: {
      modeLabel: 'Java Full-Stack App',
      proofTitle: 'Spring Boot 3 + Multi-Datasource Architecture',
      screenshotSlotPath: '/assets/projects/enterprise-hr/directory.webp',
      apiJsonSnippet: `{ "backend": "Spring Boot 3", "datasources": ["H2", "MySQL", "PostgreSQL"] }`,
      schemaErdLines: ['Employee Entity -> Spring Data JPA Repository -> MySQL / PostgreSQL'],
      verificationNote: 'Inspected GitHub repo hr-backend/, hr-frontend/, and README.md.',
    },
  },
  {
    slug: 'taskflow-pro',
    title: 'TaskFlow Pro — Full-Stack Task Management System',
    subtitle:
      'Problem: Multi-user task trackers require strict backend query isolation so users only access their own records.',
    category: 'Full-Stack',
    status: 'GitHub Project',
    tags: ['Full-Stack', 'MongoDB', 'Node.js', 'React'],
    featured: false,
    year: '2026',
    originNote: 'Inspected GitHub Repo · AnilKumarBanoth/task-management-app',
    visualKind: 'taskflow-pro',
    visualMedia: {
      primaryUrl: '/images/projects/taskflow-pro.jpg',
      primaryAlt: '3D studio arrangement of tactile task workflow cards paired with translucent status glass plates and a brushed steel security padlock for JWT user isolation',
      primaryBadge: '3D Workflow & Auth Visual',
    },
    problem:
      'Multi-user productivity applications require strict per-user data isolation so authenticated users can only query, filter, or mutate their own task records.',
    role: 'Full-Stack Developer',
    process: [
      'Built Express REST APIs with Mongoose schemas, bcrypt password hashing (10 salt rounds), and stateless JWT middleware.',
      'Implemented server-side filtering, search, pagination, and per-user query scoping.',
      'Built the React (Vite) frontend with productivity analytics and responsive light/dark modes.',
    ],
    contribution:
      'Engineered the Node/Express API, Mongoose data models, JWT authentication middleware, and React frontend views.',
    databaseImplementation:
      'MongoDB via Mongoose storing hashed user credentials and user-scoped task documents so every CRUD query filters strictly by authenticated userId.',
    decisions: [
      'Enforced userId ownership predicates inside backend Mongoose queries rather than relying on frontend filtering.',
      'Separated pre-seeded Admin and Demo accounts for reproducible evaluation.',
    ],
    challenges:
      'Coordinating paginated filtering, search, and JWT expiration recovery smoothly across React state.',
    learned:
      'Authorization checks must always be enforced at the database query layer using verified token claims.',
    result:
      'Published a complete MERN task tracker with documented API endpoints and authentication isolation.',
    outcome:
      'Inspected directly on GitHub (AnilKumarBanoth/task-management-app).',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT & bcrypt'],
    architectureSteps: [
      { label: 'React (Vite)', sublabel: 'Analytics + Task Views' },
      { label: 'JWT Middleware', sublabel: 'bcrypt (10 rounds)' },
      { label: 'Express API', sublabel: 'Search & Pagination' },
      { label: 'MongoDB', sublabel: 'User-Scoped Queries' },
    ],
    assetFolder: '/assets/projects/taskflow-pro/',
    gallerySlots: [
      {
        label: 'TaskFlow Pro Dashboard',
        assetPath: '/assets/projects/taskflow-pro/dashboard.webp',
        alt: 'TaskFlow Pro task list and productivity analytics view',
        hint: 'Add screenshot at public/assets/projects/taskflow-pro/dashboard.webp',
      },
    ],
    githubRepo: 'task-management-app',
    repoSlug: 'task-management-app',
    githubUrl: 'https://github.com/AnilKumarBanoth/task-management-app',
    metricsPreview: [
      { label: 'Stack', value: 'MERN' },
      { label: 'Security', value: 'JWT + bcrypt' },
      { label: 'Scope', value: 'Per-User Data' },
    ],
    engineeringMetrics: [
      'Enforced per-user CRUD isolation at the Mongoose query layer via verified JWT claims',
      'Implemented bcrypt password hashing (10 salt rounds), search, filtering, and server pagination',
      'Shipped React (Vite) frontend with pre-seeded Admin/Demo evaluation accounts',
    ],
    codeArtifactTitle: 'Authentication & Data Isolation Pattern',
    codeArtifactLanguage: 'js',
    codeArtifactSnippet: `// Every task query scopes strictly to the verified JWT user
const tasks = await Task.find({ userId: req.user.id, ...filters })
  .sort({ updatedAt: -1 })
  .skip(offset)
  .limit(limit);`,
    proofSpec: {
      modeLabel: 'MERN Full-Stack Repo',
      proofTitle: 'JWT Auth Boundary & Mongoose Task Schema',
      screenshotSlotPath: '/assets/projects/taskflow-pro/dashboard.webp',
      apiJsonSnippet: `{ "auth": "JWT + bcrypt (10 rounds)", "db": "MongoDB (Mongoose)" }`,
      schemaErdLines: ['User (_id, email, passwordHash) --< Task (userId indexed)'],
      verificationNote: 'Inspected GitHub repo backend/, frontend/, and README.md.',
    },
  },
];
