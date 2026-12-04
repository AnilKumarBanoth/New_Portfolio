import { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  Eye,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { TechIcon } from './TechIcons';
import {
  CERTIFICATIONS,
  EDUCATION,
  HIGHLIGHTS,
  PERSON,
  SKILL_GROUPS,
  type SkillLevelTag,
  type SkillNode,
} from '../data/profile';
import { useStudio } from '../context/StudioContext';

export function AboutSection() {
  const [photoMissing, setPhotoMissing] = useState(false);

  return (
    <section
      id="about"
      className="border-t border-[#244B3C]/12 bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="landscape-card mx-auto max-w-sm rounded-3xl p-4">
              <div className="overflow-hidden rounded-2xl border border-[#244B3C]/12 bg-[#DDE8D9]/50">
                {!photoMissing ? (
                  <picture>
                    <source srcSet="/assets/profile/anil-portrait.webp" type="image/webp" />
                    <img
                      src={PERSON.photoUrl}
                      alt="Banoth Anil Kumar standing outdoors among green trees"
                      loading="lazy"
                      onError={() => setPhotoMissing(true)}
                      width={576}
                      height={1279}
                      className="h-[320px] w-full object-cover object-[50%_72%]"
                    />
                  </picture>
                ) : (
                  <div className="flex h-[320px] items-center justify-center font-serif text-4xl font-semibold text-[#244B3C]">
                    AK
                  </div>
                )}
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#54635A]">
                <span>Nizamabad · Phagwara · Hyderabad</span>
                <span className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-2.5 py-0.5 font-semibold text-[#244B3C]">
                  India
                </span>
              </div>
            </div>
          </div>

          <div className="landscape-card rounded-3xl p-6 sm:p-8 lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
              Databases, backend systems, and clear interfaces.
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#3D4E45] sm:text-base">
              <p>
                I completed my B.Tech in Computer Science &amp; Engineering (May 2026) at Lovely
                Professional University after earning a Diploma in Embedded Systems in Nizamabad.
                During my Software Trainee (DBA) internship at Vision Waves Technologies (Jun–Aug
                2026), I worked across MySQL, InnoDB Cluster, ClickHouse, PostgreSQL, backups, and
                Linux/Docker/Kubernetes health checks.
              </p>
              <p>
                Alongside database administration and SQL engineering, I build full-stack
                applications in TypeScript, Node.js, Java Spring Boot, Python FastAPI, and React,
                and maintain UI/UX design with Figma as a supporting specialization.
              </p>
            </div>

            {/* Verified Highlights */}
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4 shadow-xs"
                >
                  <span className="inline-block rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#244B3C]">
                    {item.tag}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-[#3D4E45]">{item.text}</p>
                </div>
              ))}
            </div>

            {/* Single low-priority note on current part-time Storyline work */}
            <p className="mt-6 rounded-2xl border border-[#244B3C]/10 bg-[#EFEDE2]/80 px-4 py-3 text-xs leading-relaxed text-[#54635A]">
              <strong className="text-[#3D4E45]">Additional Work Note:</strong> {PERSON.partTimeNote}
            </p>
          </div>
        </div>

        {/* Education & Credentials Strip */}
        <div id="certifications" className="mt-12 border-t border-[#244B3C]/12 pt-10">
          <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-5 sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#244B3C]">
                Education &amp; Credentials
              </p>
              <h3 className="mt-1 font-display text-2xl font-normal text-[#26332D] sm:text-3xl">
                Academic Foundation &amp; Certifications
              </h3>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree + edu.institution}
                className="landscape-card flex items-start gap-3.5 rounded-2xl p-5"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DDE8D9] text-[#244B3C]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-xs font-semibold text-[#9E5532]">
                    {edu.period}
                  </span>
                  <h4 className="mt-0.5 text-base font-bold text-[#26332D]">
                    {edu.degree} in {edu.field}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#54635A]">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="landscape-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#244B3C]">
                      <Award className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="text-[11px] font-medium text-[#54635A]">
                      {cert.dateOrScope}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-[#26332D]">{cert.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#54635A]">{cert.note}</p>
                </div>

                <div className="mt-4 border-t border-[#244B3C]/10 pt-3 text-[11px] font-medium">
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#244B3C] hover:underline"
                    >
                      Verify Credential ↗
                    </a>
                  ) : (
                    <span className="text-[#54635A]">
                      {cert.isPendingVerification
                        ? 'Verification details tracked in docs/MISSING.md'
                        : 'Verified on CV'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const LEVEL_STYLES: Record<SkillLevelTag, string> = {
  'Used Directly': 'border-[#244B3C]/30 bg-[#DDE8D9] text-[#244B3C] font-bold',
  Working: 'border-[#879F83]/45 bg-[#EFF5F4] text-[#26332D] font-semibold',
  Explored: 'border-[#C57C56]/30 bg-[#F5E7DF] text-[#8F4624] font-medium',
};

export function SkillsSection() {
  const { activeRole, openTerminal } = useStudio();
  const [selectedClusterId, setSelectedClusterId] = useState(SKILL_GROUPS[0].id);
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(SKILL_GROUPS[0].items[0]);

  const activeCluster =
    SKILL_GROUPS.find((g) => g.id === selectedClusterId) ?? SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      className="border-t border-[#244B3C]/12 bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-6 sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#244B3C]">
              Technical Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
              Technical Skills &amp; Exposure Levels
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#54635A] sm:text-base">
              Verified against CV and GitHub repositories—clearly distinguishing tools{' '}
              <span className="font-semibold text-[#244B3C]">Used Directly</span>,{' '}
              <span className="font-semibold text-[#26332D]">Working</span> knowledge, and{' '}
              <span className="font-semibold text-[#9E5532]">Explored</span> concepts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openTerminal('SELECT * FROM skills;')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-2 font-mono text-xs font-semibold text-[#244B3C] transition hover:border-[#244B3C]"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Query skills in SQLite</span>
          </button>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SKILL_GROUPS.map((grp) => {
            const isSelected = grp.id === activeCluster.id;
            const isRoleAligned = grp.roleRelevance.includes(activeRole);
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => {
                  setSelectedClusterId(grp.id);
                  setHoveredSkill(grp.items[0]);
                }}
                className={`rounded-2xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC] shadow-md'
                    : 'border-[#244B3C]/12 bg-[#FFFEFA]/90 text-[#26332D] hover:border-[#244B3C]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                      isSelected ? 'text-[#DDE8D9]' : 'text-[#9E5532]'
                    }`}
                  >
                    {grp.items.length} Areas
                  </span>
                  {isRoleAligned && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        isSelected
                          ? 'bg-[#DDE8D9] text-[#244B3C]'
                          : 'border border-[#244B3C]/20 bg-[#DDE8D9]/70 text-[#244B3C]'
                      }`}
                    >
                      Focus
                    </span>
                  )}
                </div>
                <div className="mt-2 font-serif text-lg font-medium leading-snug">{grp.title}</div>
                <p
                  className={`mt-1 line-clamp-2 text-xs leading-relaxed ${
                    isSelected ? 'text-[#DDE8D9]' : 'text-[#54635A]'
                  }`}
                >
                  {grp.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="landscape-card rounded-3xl p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#244B3C]/12 pb-3">
              <span className="font-serif text-lg font-medium text-[#26332D]">
                {activeCluster.title}
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#244B3C]">
                  <span className="h-2 w-2 rounded-full bg-[#244B3C]" /> Used Directly
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#26332D]">
                  <span className="h-2 w-2 rounded-full bg-[#879F83]" /> Working
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#9E5532]">
                  <span className="h-2 w-2 rounded-full bg-[#C57C56]" /> Explored
                </span>
              </div>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {activeCluster.items.map((node) => {
                const isInspected = hoveredSkill?.name === node.name;
                return (
                  <button
                    key={node.name}
                    type="button"
                    onMouseEnter={() => setHoveredSkill(node)}
                    onFocus={() => setHoveredSkill(node)}
                    onClick={() => setHoveredSkill(node)}
                    className={`flex min-h-[48px] items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-xs transition ${
                      isInspected
                        ? 'border-[#244B3C] bg-[#DDE8D9]/75 font-semibold text-[#26332D]'
                        : 'border-[#244B3C]/12 bg-[#F6F4EC]/75 text-[#3D4E45] hover:border-[#244B3C]/35'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <TechIcon name={node.icon} className="h-4 w-4 shrink-0" />
                      <span className="truncate">{node.name}</span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] ${
                        LEVEL_STYLES[node.level]
                      }`}
                    >
                      {node.level}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="landscape-card rounded-3xl p-6 lg:col-span-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9E5532]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Evidence &amp; Context</span>
            </div>
            {hoveredSkill && (
              <div className="mt-4">
                <div className="flex items-center gap-2.5">
                  <TechIcon name={hoveredSkill.icon} className="h-6 w-6 shrink-0" />
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] ${
                      LEVEL_STYLES[hoveredSkill.level]
                    }`}
                  >
                    {hoveredSkill.level}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-xl font-medium text-[#26332D]">
                  {hoveredSkill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3D4E45]">
                  {hoveredSkill.detail}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { openRecruiterBrief } = useStudio();
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Opportunity — DBA / Database / Software Engineering Role');
  const [message, setMessage] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const sanitizeText = (raw: string) => raw.replace(/[<>]/g, '').slice(0, 1200);

  const mailtoHref = `mailto:${PERSON.email}?subject=${encodeURIComponent(
    sanitizeText(subject),
  )}&body=${encodeURIComponent(sanitizeText(message))}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/15 bg-transparent py-16 sm:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="landscape-card max-w-2xl rounded-3xl p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
            Get in Touch
          </p>
          <h2 className="mt-2 font-display text-4xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
            Let&apos;s build something meaningful.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#3D4E45] sm:text-base">
            Open to opportunities in Database Administration, Database / SQL Engineering, Software
            / Full-Stack Development, and UI/UX Design.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="landscape-card space-y-4 rounded-3xl p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#54635A]">
                  Email
                </div>
                <a
                  href={`mailto:${PERSON.email}`}
                  className="mt-0.5 block truncate text-sm font-bold text-[#26332D] hover:text-[#244B3C]"
                >
                  {PERSON.email}
                </a>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-3 py-1.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#244B3C]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
              <Phone className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#54635A]">
                  Phone
                </div>
                <a href="tel:+919014665940" className="text-sm font-bold text-[#26332D]">
                  {PERSON.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
              <MapPin className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#54635A]">
                  Location
                </div>
                <div className="text-sm font-bold text-[#26332D]">
                  {PERSON.location} · {PERSON.remoteNote}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={PERSON.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#244B3C]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSON.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSON.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                <span className="font-bold">X</span>
                <span>Profile</span>
              </a>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <a
                href={PERSON.links.cvPdf}
                download="Banoth_Anil_Kumar_CV.pdf"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#244B3C] px-4 py-3 text-xs font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                onClick={openRecruiterBrief}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-3 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                <Share2 className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
                <span>Share Brief</span>
              </button>
            </div>
          </div>

          <div className="landscape-card rounded-3xl p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#244B3C]">
              <Mail className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
              <span>Compose Email Draft</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#54635A]">
              Static portfolio: clicking below opens your device&apos;s email application addressed
              directly to {PERSON.email} (no mock form submission).
            </p>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-[#54635A]">
                  Subject
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#244B3C]/20 bg-[#FFFEFA] px-3.5 py-2.5 text-sm text-[#26332D] focus:border-[#244B3C] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wider text-[#54635A]">
                  Message
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview schedule, or technical inquiry..."
                  className="mt-1.5 w-full rounded-xl border border-[#244B3C]/20 bg-[#FFFEFA] px-3.5 py-2.5 text-sm text-[#26332D] placeholder-[#68766D] focus:border-[#244B3C] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-2.5 text-sm font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </a>
                <a
                  href={`mailto:${PERSON.email}`}
                  className="text-xs font-semibold text-[#244B3C] underline underline-offset-4 hover:text-[#9E5532]"
                >
                  or email {PERSON.email} directly
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { openTerminal, openRecruiterBrief, recruiterMode, toggleRecruiterMode } = useStudio();

  return (
    <footer className="border-t border-[#244B3C]/15 bg-[#F6F4EC]/90 py-8 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-base font-medium text-[#26332D]">
            {PERSON.name} · Database Engineering, Software &amp; UI/UX
          </p>
          <p className="mt-0.5 text-xs text-[#54635A]">
            Hyderabad, India · Remote Friendly · Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#3D4E45]">
          <button
            type="button"
            onClick={toggleRecruiterMode}
            aria-pressed={recruiterMode}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition ${
              recruiterMode
                ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                : 'border-[#244B3C]/18 bg-[#FFFEFA] text-[#3D4E45] hover:border-[#244B3C]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{recruiterMode ? 'Calm Reading: ON' : 'Calm Reading Mode'}</span>
          </button>

          <button
            type="button"
            onClick={openRecruiterBrief}
            className="text-[#244B3C] hover:underline"
          >
            Share Brief
          </button>
          <button
            type="button"
            onClick={() => openTerminal('help')}
            className="text-[#244B3C] hover:underline"
          >
            SQL Terminal
          </button>
          <a
            href={PERSON.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#244B3C]"
          >
            GitHub
          </a>
          <a
            href={PERSON.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#244B3C]"
          >
            LinkedIn
          </a>
          <a
            href={PERSON.links.x}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#244B3C]"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
