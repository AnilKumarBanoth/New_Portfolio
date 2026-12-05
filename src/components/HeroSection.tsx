import { Download, Mail, MapPin } from 'lucide-react';
import { PERSON } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#244B3C]/12 bg-transparent"
    >
      {/* Subtle directional morning mist solely behind left typography so the living sky, sun, sun rays, and swaying forest remain visible */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F4EC]/85 via-[#F6F4EC]/55 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: First-Screen Recruiter Clarity */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#DDE8D9]/95 px-4 py-1.5 text-[0.9rem] font-semibold text-[#244B3C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#244B3C]" aria-hidden="true" />
                {PERSON.statusBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/18 bg-[#FFFEFA]/90 px-4 py-1.5 text-[0.9rem] font-medium text-[#26332D]">
                <MapPin className="h-4 w-4 text-[#9E5532]" aria-hidden="true" />
                {PERSON.location} · {PERSON.remoteNote}
              </span>
            </div>

            <p className="mt-6 text-[0.95rem] font-bold uppercase tracking-[0.14em] text-[#9E5532]">
              {PERSON.name}
            </p>

            <h1 className="mt-3 font-display font-normal text-[#26332D]">
              {PERSON.positioningHeadline}
            </h1>

            <p className="mt-5 max-w-2xl text-[1.1rem] leading-[1.7] text-[#26332D]">
              {PERSON.supportingDescription}
            </p>

            {/* Primary First-Screen Action Buttons: Download Resume, GitHub, LinkedIn, Email */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PERSON.links.cvPdf}
                download="Banoth_Anil_Kumar_CV.pdf"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-3 text-[0.95rem] font-semibold text-[#F6F4EC] shadow-[0_10px_24px_-6px_rgba(36,75,60,0.35)] transition hover:bg-[#1B3B2F]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PERSON.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA]/95 px-5 py-3 text-[0.95rem] font-semibold text-[#26332D] transition hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
              >
                <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSON.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA]/95 px-5 py-3 text-[0.95rem] font-semibold text-[#26332D] transition hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
              >
                <LinkedInIcon className="h-4 w-4 text-[#244B3C]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${PERSON.email}`}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C57C56]/45 bg-[#F5E7DF]/90 px-5 py-3 text-[0.95rem] font-semibold text-[#8F4624] transition hover:border-[#9E5532] hover:bg-[#F5E7DF]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Column: Portrait Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md rounded-3xl border border-[#244B3C]/15 bg-[#FFFEFA]/94 p-4 shadow-[0_24px_54px_-16px_rgba(36,75,60,0.2)] backdrop-blur-md sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-[#244B3C]/10 bg-[#DDE8D9]/40">
                <picture>
                  <source srcSet="/assets/profile/anil-portrait.webp" type="image/webp" />
                  <img
                    src={PERSON.photoUrl}
                    alt="Portrait of Banoth Anil Kumar outdoors framed by green trees"
                    width={576}
                    height={1279}
                    fetchPriority="high"
                    className="h-[320px] w-full object-cover object-[50%_46%] sm:h-[380px]"
                  />
                </picture>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-serif text-[1.15rem] font-medium text-[#26332D]">{PERSON.name}</p>
                  <p className="text-[0.9rem] text-[#4E5E55]">
                    B.Tech CSE (May 2026) · Full-Stack &amp; SQL
                  </p>
                </div>
                <a
                  href="#projects"
                  className="rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3.5 py-1.5 text-[0.88rem] font-semibold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-[#F6F4EC]"
                >
                  View Projects ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
