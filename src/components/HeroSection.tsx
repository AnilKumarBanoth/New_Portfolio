import { ArrowDownRight, ArrowRight, Database, Download, Layers, MapPin, Palette } from 'lucide-react';
import { PERSON, type RoleKey } from '../data/profile';
import { useStudio } from '../context/StudioContext';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const FOCUS_ICONS: Record<RoleKey, typeof Layers> = {
  DBA: Database,
  'FULL-STACK': Layers,
  DESIGN: Palette,
};

export function HeroSection() {
  const { activeRole, setActiveRole } = useStudio();

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#244B3C]/12 bg-transparent"
    >
      {/* Subtle directional morning mist solely behind left typography so the living sky, sun, sun rays, and swaying forest remain vivid */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F4EC]/78 via-[#F6F4EC]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clear Engineering & DBA Identity */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9]/90 px-3.5 py-1.5 text-xs font-semibold text-[#244B3C] backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#244B3C]" aria-hidden="true" />
                {PERSON.statusBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA]/85 px-3.5 py-1.5 text-xs font-medium text-[#3D4E45] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
                {PERSON.location} · {PERSON.remoteNote}
              </span>
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#9E5532]">
              {PERSON.name}
            </p>

            <h1 className="mt-3 font-display text-4xl font-normal leading-[1.08] tracking-tight text-[#26332D] sm:text-5xl lg:text-[3.5rem]">
              {PERSON.positioningHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3D4E45] sm:text-lg">
              {PERSON.supportingDescription}
            </p>

            <p className="mt-2.5 text-xs font-semibold tracking-wide text-[#244B3C]">
              Target Roles: Database Administrator (DBA) · Database / SQL Engineer · Software / Full-Stack Developer · UI/UX Designer
            </p>

            {/* Three Focus Areas */}
            <div className="mt-7">
              <div
                className="grid gap-2.5 sm:grid-cols-3"
                role="tablist"
                aria-label="Professional focus areas"
              >
                {PERSON.focusAreas.map((area) => {
                  const Icon = FOCUS_ICONS[area.id];
                  const active = activeRole === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveRole(area.id)}
                      className={`group flex flex-col items-start rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-[#244B3C] bg-[#FFFEFA]/95 shadow-[0_10px_24px_-8px_rgba(36,75,60,0.18)]'
                          : 'border-[#244B3C]/12 bg-[#FFFEFA]/78 hover:border-[#244B3C]/35 hover:bg-[#FFFEFA]/95'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition ${
                            active
                              ? 'bg-[#244B3C] text-[#F6F4EC]'
                              : 'bg-[#DDE8D9] text-[#244B3C]'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C57C56]" aria-hidden="true" />
                        )}
                      </div>
                      <span className="mt-2.5 text-xs font-bold leading-snug text-[#26332D]">
                        {area.title}
                      </span>
                      <span className="mt-1 text-[11px] leading-relaxed text-[#54635A]">
                        {area.summary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PERSON.links.cvPdf}
                download="Banoth_Anil_Kumar_CV.pdf"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-3 text-sm font-semibold text-[#F6F4EC] shadow-[0_10px_24px_-6px_rgba(36,75,60,0.35)] transition hover:bg-[#1B3B2F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>

              <a
                href="#featured-projects"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA]/90 px-6 py-3 text-sm font-semibold text-[#244B3C] backdrop-blur-sm transition hover:border-[#244B3C] hover:bg-[#FFFEFA]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#26332D] underline decoration-[#C57C56]/60 decoration-2 underline-offset-4 transition hover:text-[#244B3C] hover:decoration-[#244B3C]"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Verified External Profiles */}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-medium text-[#3D4E45]">
              <a
                href={PERSON.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-[#244B3C]"
              >
                <LinkedInIcon className="h-4 w-4 text-[#244B3C]" />
                <span>LinkedIn</span>
              </a>
              <span className="text-[#879F83]" aria-hidden="true">
                ·
              </span>
              <a
                href={PERSON.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-[#244B3C]"
              >
                <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
                <span>github.com/{PERSON.githubHandle}</span>
              </a>
              <span className="text-[#879F83]" aria-hidden="true">
                ·
              </span>
              <a
                href={PERSON.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#244B3C]"
              >
                <span className="font-semibold">X</span>
                <span>@AnilNayak525136</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-[#244B3C]/15 bg-[#FFFEFA]/92 p-4 shadow-[0_24px_54px_-16px_rgba(36,75,60,0.2)] backdrop-blur-md sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-[#244B3C]/10 bg-[#DDE8D9]/40">
                <picture>
                  <source srcSet="/assets/profile/anil-portrait.webp" type="image/webp" />
                  <img
                    src={PERSON.photoUrl}
                    alt="Portrait of Banoth Anil Kumar outdoors framed by green trees"
                    width={576}
                    height={1279}
                    fetchPriority="high"
                    className="h-[340px] w-full object-cover object-[50%_46%] sm:h-[420px]"
                  />
                </picture>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-serif text-lg font-medium text-[#26332D]">{PERSON.name}</p>
                  <p className="text-xs text-[#54635A]">
                    B.Tech CSE (May 2026) · DBA &amp; Software Engineering
                  </p>
                </div>
                <span className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-3 py-1 text-[11px] font-semibold text-[#244B3C]">
                  Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
