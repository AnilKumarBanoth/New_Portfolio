import { useState } from 'react';
import { Camera, Database, GitBranch, Layers3 } from 'lucide-react';
import { PROJECTS, type ProjectVisualKind } from '../data/projects';

/**
 * Renders genuine project-specific Database Schema / ERD & Architecture Blueprints
 * built directly from each project's real PostgreSQL/Prisma/MongoDB/JPA schemas.
 */
function ProjectTechnicalBlueprint({ kind }: { kind: ProjectVisualKind }) {
  if (kind === 'jalaganga-erp') {
    return (
      <svg
        viewBox="0 0 460 210"
        className="h-full w-full"
        role="img"
        aria-label="Jalaganga Borewells ERP PostgreSQL schema and offline sync blueprint"
      >
        <rect width="460" height="210" fill="#EFF3F0" rx="14" />
        <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          database/schema.sql · Supabase PostgreSQL + Offline Fallback
        </text>
        {[
          { x: 20, y: 42, w: 125, h: 66, title: 'customers', cols: ['id VARCHAR PK', 'name, phone'] },
          { x: 168, y: 42, w: 132, h: 66, title: 'projects (points)', cols: ['15ft rods · 7"/10" casing', 'depth_rate · OB charge'] },
          { x: 322, y: 42, w: 118, h: 66, title: 'expenses & workers', cols: ['diesel · maintenance', 'crew_advances'] },
        ].map((t) => (
          <g key={t.title}>
            <rect x={t.x} y={t.y} width={t.w} height={t.h} rx="8" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
            <rect x={t.x} y={t.y} width={t.w} height="22" rx="8" fill="#244B3C" />
            <text x={t.x + 8} y={t.y + 14} fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {t.title}
            </text>
            <text x={t.x + 8} y={t.y + 40} fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">
              {t.cols[0]}
            </text>
            <text x={t.x + 8} y={t.y + 54} fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">
              {t.cols[1]}
            </text>
          </g>
        ))}
        <path d="M145,75 L168,75 M300,75 L322,75" stroke="#C57C56" strokeWidth="1.8" />
        <rect x="20" y="128" width="420" height="58" rx="10" fill="#FFFEFA" stroke="#C57C56" strokeOpacity="0.4" />
        <text x="34" y="149" fill="#9E5532" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Zod Calculation Engine → Append-Only Partial Payments → Browser Local Fallback
        </text>
        <text x="34" y="169" fill="#54635A" fontSize="8.5" fontFamily="Manrope, sans-serif">
          Replaces 3 legacy forms (Points, Expenses, Crew) · Live at jalaganga-borewells-management-p2cv.vercel.app
        </text>
      </svg>
    );
  }

  if (kind === 'stratapulse') {
    return (
      <svg
        viewBox="0 0 460 210"
        className="h-full w-full"
        role="img"
        aria-label="StrataPulse Prisma PostgreSQL schema and SSRF CIDR probe guard diagram"
      >
        <rect width="460" height="210" fill="#ECF2F2" rx="14" />
        <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          backend/prisma/schema.prisma · PostgreSQL 16 + Express 5 SSRF Guard
        </text>
        <rect x="20" y="44" width="128" height="72" rx="8" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
        <rect x="20" y="44" width="128" height="22" rx="8" fill="#244B3C" />
        <text x="28" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">Service &amp; User</text>
        <text x="28" y="82" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">RBAC: ADMIN/ENG/VIEW</text>
        <text x="28" y="98" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">status · env · tier</text>

        <rect x="170" y="44" width="132" height="72" rx="8" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
        <rect x="170" y="44" width="132" height="22" rx="8" fill="#244B3C" />
        <text x="178" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">MonitorCheck</text>
        <text x="178" y="82" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">@@index([serviceId,</text>
        <text x="178" y="96" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">  checkedAt])</text>

        <rect x="322" y="44" width="118" height="72" rx="8" fill="#FFFEFA" stroke="#C57C56" strokeOpacity="0.45" />
        <rect x="322" y="44" width="118" height="22" rx="8" fill="#9E5532" />
        <text x="330" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">Incident + Audit</text>
        <text x="330" y="82" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">SEV1–SEV4 RCA</text>
        <text x="330" y="98" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">Immutable AuditLog</text>

        <path d="M148,80 L170,80 M302,80 L322,80" stroke="#244B3C" strokeWidth="1.6" />
        <rect x="20" y="132" width="420" height="54" rx="10" fill="#1D352B" />
        <text x="34" y="153" fill="#DDE8D9" fontSize="8.8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          SSRF Probe Guard: DNS A/AAAA Pre-Check → Reject 127/8, RFC1918, 169.254.169.254
        </text>
        <text x="34" y="172" fill="#A8C5C7" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
          Stack: Next.js 15 · Express 5 · OpenAPI 3.0.3 · Vitest · k8s/ · infra/terraform
        </text>
      </svg>
    );
  }

  if (kind === 'amrutam-backend') {
    return (
      <svg
        viewBox="0 0 460 210"
        className="h-full w-full"
        role="img"
        aria-label="Amrutam Telemedicine PostgreSQL range partitioning and GIN indexing diagram"
      >
        <rect width="460" height="210" fill="#F0F3ED" rx="14" />
        <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          sql/02_partitioning.sql &amp; 03_indexes_and_constraints.sql
        </text>
        <rect x="20" y="44" width="205" height="74" rx="8" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
        <rect x="20" y="44" width="205" height="22" rx="8" fill="#244B3C" />
        <text x="28" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Monthly Range Partitioning
        </text>
        <text x="28" y="81" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">consultations_2026_10 / 11 / 12</text>
        <text x="28" y="96" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">audit_logs + DEFAULT partition</text>

        <rect x="240" y="44" width="200" height="74" rx="8" fill="#FFFEFA" stroke="#9E5532" strokeOpacity="0.4" />
        <rect x="240" y="44" width="200" height="22" rx="8" fill="#9E5532" />
        <text x="248" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Specialized PG Indexes
        </text>
        <text x="248" y="81" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">Partial: WHERE status=AVAILABLE</text>
        <text x="248" y="96" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">GIN(languages) · Composite B-tree</text>

        <rect x="20" y="132" width="420" height="54" rx="10" fill="#1D352B" />
        <text x="34" y="153" fill="#DDE8D9" fontSize="8.8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Node.js 22 · TypeScript · 01_schema.sql → 04_seed_data.sql · Jest Tests
        </text>
        <text x="34" y="172" fill="#A8C5C7" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
          Includes docker/ · k8s/ manifests · terraform/ IaC · docs/
        </text>
      </svg>
    );
  }

  if (kind === 'hrone-api') {
    return (
      <svg
        viewBox="0 0 460 210"
        className="h-full w-full"
        role="img"
        aria-label="HROne FastAPI and MongoDB compound unique index diagram"
      >
        <rect width="460" height="210" fill="#F4F1E8" rx="14" />
        <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          FastAPI + MongoDB · DECISIONS.md &amp; DATA_MODEL.md
        </text>
        <rect x="20" y="44" width="198" height="74" rx="8" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
        <rect x="20" y="44" width="198" height="22" rx="8" fill="#244B3C" />
        <text x="28" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          MongoDB Startup Indexes
        </text>
        <text x="28" y="81" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">Unique: {'{emp_code, date}'}</text>
        <text x="28" y="96" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">Range: {'{date, emp_code}'}</text>

        <rect x="236" y="44" width="204" height="74" rx="8" fill="#FFFEFA" stroke="#9E5532" strokeOpacity="0.4" />
        <rect x="236" y="44" width="204" height="22" rx="8" fill="#9E5532" />
        <text x="244" y="58" fill="#F6F4EC" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Atomic Concurrency Guard
        </text>
        <text x="244" y="81" fill="#3D4E45" fontSize="8" fontFamily="JetBrains Mono, monospace">DuplicateKeyError → HTTP 409</text>
        <text x="244" y="96" fill="#54635A" fontSize="8" fontFamily="JetBrains Mono, monospace">$setWindowFields · $rank ties</text>

        <rect x="20" y="132" width="420" height="54" rx="10" fill="#1D352B" />
        <text x="34" y="153" fill="#DDE8D9" fontSize="8.8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Python 3.11 · FastAPI · openapi.yaml · IST/UTC Boundary Normalization
        </text>
        <text x="34" y="172" fill="#A8C5C7" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
          Includes REVIEW.md defect audit &amp; sample_seed.py
        </text>
      </svg>
    );
  }

  if (kind === 'enterprise-hr') {
    return (
      <svg
        viewBox="0 0 460 210"
        className="h-full w-full"
        role="img"
        aria-label="Enterprise HR Spring Boot 3 and Angular architecture diagram"
      >
        <rect width="460" height="210" fill="#EFF3F0" rx="14" />
        <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          hr-management-system · Spring Boot 3 + Angular + MySQL/PostgreSQL
        </text>
        {[
          { x: 20, title: 'hr-frontend/', sub: 'Angular · TypeScript · RxJS', dark: false },
          { x: 168, title: 'hr-backend/', sub: 'Spring Boot 3 · Validation', dark: true },
          { x: 316, title: 'Datasource', sub: 'H2 · MySQL · PostgreSQL', dark: false },
        ].map((b, i) => (
          <g key={b.title}>
            <rect
              x={b.x}
              y="54"
              width="124"
              height="68"
              rx="10"
              fill={b.dark ? '#244B3C' : '#FFFEFA'}
              stroke="#244B3C"
              strokeOpacity="0.3"
            />
            <text
              x={b.x + 12}
              y="82"
              fill={b.dark ? '#F6F4EC' : '#26332D'}
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              {b.title}
            </text>
            <text
              x={b.x + 12}
              y="102"
              fill={b.dark ? '#DDE8D9' : '#54635A'}
              fontSize="8"
              fontFamily="Manrope, sans-serif"
            >
              {b.sub}
            </text>
            {i < 2 && <path d={`M${b.x + 124},88 L${b.x + 148},88`} stroke="#C57C56" strokeWidth="2" />}
          </g>
        ))}
        <rect x="20" y="140" width="420" height="44" rx="10" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.2" />
        <text x="34" y="166" fill="#3D4E45" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
          DTO Validation → Spring Data JPA / Hibernate → Profile-Switched SQL Schemas
        </text>
      </svg>
    );
  }

  // taskflow-pro
  return (
    <svg
      viewBox="0 0 460 210"
      className="h-full w-full"
      role="img"
      aria-label="TaskFlow Pro MERN JWT authentication and MongoDB isolation architecture"
    >
      <rect width="460" height="210" fill="#F2EFE8" rx="14" />
      <text x="20" y="26" fill="#244B3C" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        task-management-app · MERN Stack + JWT Per-User Query Isolation
      </text>
      {[
        { x: 20, title: 'React (Vite)', sub: 'Filter · Pagination · Analytics' },
        { x: 168, title: 'Express + JWT', sub: 'bcrypt (10 rounds) Auth' },
        { x: 316, title: 'MongoDB', sub: 'User-Scoped Task Docs' },
      ].map((b, i) => (
        <g key={b.title}>
          <rect x={b.x} y="54" width="124" height="68" rx="10" fill="#FFFEFA" stroke="#244B3C" strokeOpacity="0.3" />
          <text x={b.x + 12} y="82" fill="#244B3C" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            {b.title}
          </text>
          <text x={b.x + 12} y="102" fill="#54635A" fontSize="8" fontFamily="Manrope, sans-serif">
            {b.sub}
          </text>
          {i < 2 && <path d={`M${b.x + 124},88 L${b.x + 148},88`} stroke="#C57C56" strokeWidth="2" />}
        </g>
      ))}
      <rect x="20" y="140" width="420" height="44" rx="10" fill="#1D352B" />
      <text x="34" y="166" fill="#DDE8D9" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
        Task.find({'{ userId: req.user.id }'}) · Pre-Seeded Admin &amp; Demo Accounts
      </text>
    </svg>
  );
}

/**
 * Unified visual switcher for each project:
 * - 'visual': Primary 3D project illustration (plus toggle to real Live App Capture / secondary view where available)
 * - 'diagram': Bespoke Database Schema / SQL Architecture Blueprint
 * - 'flow': End-to-End Request & Data Pipeline Stages
 */
export function ProjectVisualPreview({
  kind,
  tall = false,
}: {
  kind: ProjectVisualKind;
  tall?: boolean;
}) {
  const project = PROJECTS.find((p) => p.visualKind === kind) ?? PROJECTS[0];
  const media = project.visualMedia;
  const [mode, setMode] = useState<'visual' | 'capture' | 'diagram' | 'flow'>('visual');

  const frameHeight = tall ? 'h-64 sm:h-80' : 'h-56';

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex flex-wrap items-center rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] p-0.5 text-[0.84rem]"
          role="group"
          aria-label="Project visual mode"
        >
          <button
            type="button"
            onClick={() => setMode('visual')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition ${
              mode === 'visual'
                ? 'bg-[#244B3C] text-[#F6F4EC]'
                : 'text-[#54635A] hover:text-[#26332D]'
            }`}
          >
            <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3D Visual</span>
          </button>

          {media.secondaryUrl && (
            <button
              type="button"
              onClick={() => setMode('capture')}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition ${
                mode === 'capture'
                  ? 'bg-[#0B2545] text-[#F6F4EC]'
                  : 'text-[#54635A] hover:text-[#26332D]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{media.secondaryBadge ?? 'Capture'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMode('diagram')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition ${
              mode === 'diagram'
                ? 'bg-[#244B3C] text-[#F6F4EC]'
                : 'text-[#54635A] hover:text-[#26332D]'
            }`}
          >
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Schema</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('flow')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-medium transition ${
              mode === 'flow'
                ? 'bg-[#244B3C] text-[#F6F4EC]'
                : 'text-[#54635A] hover:text-[#26332D]'
            }`}
          >
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Flow</span>
          </button>
        </div>

        <span className="text-[0.82rem] font-medium text-[#54635A]">
          {mode === 'capture' && media.secondaryBadge
            ? media.secondaryBadge
            : mode === 'visual'
              ? media.primaryBadge
              : mode === 'diagram'
                ? 'Schema Blueprint'
                : 'Pipeline Flow'}
        </span>
      </div>

      {mode === 'visual' ? (
        <figure
          className={`relative w-full overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2] ${frameHeight}`}
        >
          <img
            src={media.primaryUrl}
            alt={media.primaryAlt}
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA]/92 px-3 py-0.5 text-[0.78rem] font-semibold text-[#26332D] shadow-sm backdrop-blur-sm">
            {media.primaryBadge}
          </figcaption>
        </figure>
      ) : mode === 'capture' && media.secondaryUrl ? (
        <figure
          className={`relative w-full overflow-hidden rounded-2xl border border-[#0B2545]/20 bg-[#0B1726] ${frameHeight}`}
        >
          <img
            src={media.secondaryUrl}
            alt={media.secondaryAlt ?? media.primaryAlt}
            width={1280}
            height={760}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-white/20 bg-[#071E3D]/90 px-3 py-0.5 text-[0.78rem] font-semibold text-cyan-100 shadow-sm backdrop-blur-sm">
            {media.secondaryBadge}
          </figcaption>
        </figure>
      ) : mode === 'diagram' ? (
        <div
          className={`relative w-full overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2] ${frameHeight}`}
        >
          <ProjectTechnicalBlueprint kind={kind} />
        </div>
      ) : (
        <div
          className={`flex w-full flex-col justify-between rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2]/85 p-4 text-[0.92rem] ${
            tall ? 'min-h-[16rem]' : 'min-h-[14rem]'
          }`}
        >
          <div className="grid gap-2.5 sm:grid-cols-2">
            {project.architectureSteps.map((step, i) => (
              <div
                key={step.label}
                className="rounded-xl border border-[#244B3C]/12 bg-[#FFFEFA] px-3 py-2.5"
              >
                <div className="font-mono text-[0.82rem] font-semibold text-[#9E5532]">
                  Stage 0{i + 1}
                </div>
                <div className="mt-0.5 font-bold text-[#26332D]">{step.label}</div>
                <div className="text-[0.86rem] text-[#54635A]">{step.sublabel}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-[#244B3C]/10 pt-2 text-[0.88rem] text-[#54635A]">
            {project.proofSpec.verificationNote}
          </div>
        </div>
      )}
    </div>
  );
}
