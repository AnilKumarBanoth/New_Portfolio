import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Link2, MapPin, Printer, Share2, ShieldCheck, X } from 'lucide-react';
import { EDUCATION, EXPERIENCE, HIRING_LOGISTICS, PERSON, ROLE_PROFILES, type RoleKey } from '../data/profile';
import { PROJECTS, type ProjectCategory } from '../data/projects';
import { ROLE_TO_QUERY, useStudio } from '../context/StudioContext';

const ROLE_ORDER: RoleKey[] = ['FULL-STACK', 'DBA', 'DESIGN'];

const ROLE_TO_CATEGORY: Record<RoleKey, ProjectCategory> = {
  DBA: 'Database & Backend',
  'FULL-STACK': 'Full-Stack',
  DESIGN: 'Full-Stack',
};

const TAILORED_LINK_OPTIONS: {
  role: RoleKey;
  query: 'dba' | 'fullstack' | 'design';
  title: string;
}[] = [
  { role: 'DBA', query: 'dba', title: 'DBA / Data Systems' },
  { role: 'FULL-STACK', query: 'fullstack', title: 'Software / Full-Stack' },
  { role: 'DESIGN', query: 'design', title: 'UI/UX Design (Figma)' },
];

function buildExecutivePitch(role: RoleKey, baseOrigin: string): string {
  const profile = ROLE_PROFILES[role];
  const primaryExp = EXPERIENCE[0];
  const edu = EDUCATION[0];
  const roleUrl = `${baseOrigin}/?role=${ROLE_TO_QUERY[role]}`;
  const targetCategory = ROLE_TO_CATEGORY[role];
  const sorted = [
    ...PROJECTS.filter((p) => p.category === targetCategory),
    ...PROJECTS.filter((p) => p.category !== targetCategory),
  ];
  const roleProjects = sorted
    .slice(0, 3)
    .map((p) => `- ${p.title} (${p.status})`)
    .join('\n');

  return [
    `${PERSON.name} — ${profile.fullTitle}`,
    `${HIRING_LOGISTICS.availabilityStatus} · ${HIRING_LOGISTICS.locations}`,
    `Contact: ${PERSON.email} | ${PERSON.phone}`,
    '',
    `Summary: ${profile.headline}`,
    '',
    `Experience: ${primaryExp.role} at ${primaryExp.company} (${primaryExp.period}).`,
    `Education: ${edu.degree} in ${edu.field} — ${edu.institution} (${edu.period}).`,
    '',
    'Selected Work:',
    roleProjects,
    '',
    `Portfolio: ${roleUrl}`,
    `GitHub: ${PERSON.links.github}`,
    `LinkedIn: ${PERSON.links.linkedin}`,
  ].join('\n');
}

const SECURITY_INVARIANTS = [
  {
    area: 'SQLite WASM Sandbox',
    control: 'Read-only SQL execution — destructive DDL/DML statements blocked deterministically.',
  },
  {
    area: 'StrataPulse Platform',
    control: 'SSRF-safe synthetic probe target validation, RBAC governance, and composite PostgreSQL indexes.',
  },
  {
    area: 'Client-Side Safety',
    control: 'Zero exposed API tokens in client code, strict CSP headers, and input sanitization.',
  },
  {
    area: 'Database Operations',
    control: 'MySQL InnoDB Cluster quorum checks, GTID/binlog review, and mysqldump/MySQL Shell restore tests.',
  },
];

export function RecruiterBriefModal() {
  const { briefOpen, closeRecruiterBrief, activeRole, setActiveRole } = useStudio();
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [copiedRoleLink, setCopiedRoleLink] = useState<string | null>(null);

  if (!briefOpen) return null;

  const baseOrigin = typeof window !== 'undefined' ? window.location.origin : PERSON.siteUrl;
  const currentRoleUrl = `${baseOrigin}/?role=${ROLE_TO_QUERY[activeRole]}`;
  const pitchText = buildExecutivePitch(activeRole, baseOrigin);
  const profile = ROLE_PROFILES[activeRole];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(currentRoleUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyTailoredLink = async (role: RoleKey, query: string) => {
    const link = `${baseOrigin}/?role=${query}`;
    setActiveRole(role);
    try {
      await navigator.clipboard.writeText(link);
      setCopiedRoleLink(query);
      setTimeout(() => setCopiedRoleLink(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyPitch = async () => {
    try {
      await navigator.clipboard.writeText(pitchText);
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${PERSON.name} — Portfolio`,
          text: `${PERSON.name}: ${profile.fullTitle}.`,
          url: currentRoleUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    await handleCopyUrl();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26332D]/50 p-3 backdrop-blur-sm sm:p-6 print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Share Portfolio and Recruiter Brief"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeRecruiterBrief();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#244B3C]/20 bg-[#F6F4EC] text-[#26332D] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#244B3C]/12 bg-[#EFEDE2] px-6 py-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3 py-0.5 text-[0.86rem] font-semibold text-[#244B3C]">
              <Share2 className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
              <span>Recruiter Brief &amp; Share Kit</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-normal text-[#26332D]">
              Share Portfolio Summary
            </h2>
            <p className="mt-1 text-[0.92rem] text-[#54635A]">
              Copy a concise, verified candidate brief or shareable role link.
            </p>
          </div>
          <button
            type="button"
            onClick={closeRecruiterBrief}
            className="rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] p-2 text-[#54635A] transition hover:border-[#244B3C] hover:text-[#26332D]"
            aria-label="Close share brief modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/55 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[0.86rem] font-bold uppercase tracking-wider text-[#244B3C]">
                Availability &amp; Tracks
              </span>
              <span className="inline-flex items-center gap-1 text-[0.9rem] font-medium text-[#26332D]">
                <MapPin className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
                <span>{HIRING_LOGISTICS.locations}</span>
              </span>
            </div>
            <p className="mt-2 text-[0.92rem] text-[#3D4E45]">{HIRING_LOGISTICS.targetTracks}</p>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
                <Link2 className="h-4 w-4" aria-hidden="true" />
                <span>Tailored Focus Links</span>
              </div>
            </div>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {TAILORED_LINK_OPTIONS.map((opt) => {
                const isCopied = copiedRoleLink === opt.query;
                const isSelected = activeRole === opt.role;
                return (
                  <button
                    key={opt.query}
                    type="button"
                    onClick={() => handleCopyTailoredLink(opt.role, opt.query)}
                    className={`flex flex-col items-start justify-between rounded-xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-[#244B3C] bg-[#DDE8D9]/70'
                        : 'border-[#244B3C]/12 bg-[#F6F4EC] hover:border-[#244B3C]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-[0.9rem] font-bold text-[#26332D]">{opt.title}</span>
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-[#244B3C]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-[#54635A]" aria-hidden="true" />
                      )}
                    </div>
                    <span className="mt-1 font-mono text-[0.82rem] text-[#54635A]">
                      {isCopied ? 'Copied!' : `/?role=${opt.query}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#244B3C] px-4 py-2 text-[0.9rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>Share View</span>
            </button>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-2 text-[0.9rem] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
            >
              {copiedUrl ? (
                <Check className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
              )}
              <span>{copiedUrl ? 'URL Copied' : 'Copy Portfolio URL'}</span>
            </button>

            <a
              href={PERSON.links.cvPdf}
              download="Banoth_Anil_Kumar_CV.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-4 py-2 text-[0.9rem] font-semibold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-[#F6F4EC]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
                  Copyable Candidate Summary
                </div>
              </div>
              <div className="inline-flex rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] p-1">
                {ROLE_ORDER.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setActiveRole(r)}
                    className={`rounded-full px-3 py-1 text-[0.84rem] font-semibold transition ${
                      activeRole === r
                        ? 'bg-[#244B3C] text-[#F6F4EC]'
                        : 'text-[#54635A] hover:text-[#26332D]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <pre className="mt-4 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#244B3C]/10 bg-[#F6F4EC] p-4 font-mono text-[0.85rem] leading-relaxed text-[#3D4E45]">
              {pitchText}
            </pre>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyPitch}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#244B3C] px-4 py-1.5 text-[0.9rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
              >
                {copiedPitch ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copiedPitch ? 'Summary Copied' : 'Copy Summary'}</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-1.5 text-[0.9rem] font-medium text-[#3D4E45] hover:border-[#244B3C]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Print Page</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
            <div className="inline-flex items-center gap-1.5 text-[0.9rem] font-bold text-[#244B3C]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Security &amp; Verification Standards</span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {SECURITY_INVARIANTS.map((item) => (
                <div
                  key={item.area}
                  className="rounded-xl border border-[#244B3C]/10 bg-[#F6F4EC] p-3"
                >
                  <div className="text-[0.92rem] font-bold text-[#26332D]">{item.area}</div>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-[#54635A]">{item.control}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#244B3C]/12 bg-[#EFEDE2] px-6 py-3.5 text-[0.88rem] text-[#54635A]">
          <span>Grounded strictly in verified portfolio records</span>
          <div className="flex items-center gap-4 font-semibold">
            <a
              href={PERSON.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#26332D] hover:text-[#244B3C]"
            >
              GitHub <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PERSON.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#26332D] hover:text-[#244B3C]"
            >
              LinkedIn <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
