import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Mail, MapPin } from 'lucide-react';
import { PERSON } from '../data/profile';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import {
  EDITORIAL_EASE,
  LightSweep,
  RevealText,
  SHARP_CINEMATIC_EASE,
  StaggerContainer,
  StaggerItem,
  useMotionTier,
} from './animations';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { reduced, isMobile } = useMotionTier();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle GPU-composited scroll parallax on desktop; disabled on mobile/reduced
  const portraitParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reduced || isMobile ? [0, 0] : [0, -28],
  );
  const mistScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduced || isMobile ? [1, 1] : [1, 1.05],
  );

  const headlineParts = PERSON.positioningHeadline.split('|').map((s) => s.trim());
  const headlinePrimary = headlineParts[0] ?? PERSON.positioningHeadline;
  const headlineSecondary = headlineParts[1] ?? '';

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden border-b border-[#244B3C]/12 bg-transparent"
    >
      {/* Subtle directional morning mist with soft cinematic initial entrance */}
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
        style={{ scale: mistScale }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F6F4EC]/88 via-[#F6F4EC]/58 to-transparent"
        aria-hidden="true"
      />

      {/* Ambient decorative coordinate accents */}
      {!reduced && !isMobile && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 0.55, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute right-10 top-8 hidden h-28 w-28 rounded-full border border-dashed border-[#244B3C]/20 lg:block"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Choreographed Recruiter Clarity */}
          <div className="lg:col-span-7">
            <StaggerContainer immediate stagger={0.08} delay={0.05} className="flex flex-wrap items-center gap-3">
              <StaggerItem mode="left">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#DDE8D9]/95 px-4 py-1.5 text-[0.9rem] font-semibold text-[#244B3C]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#244B3C]" aria-hidden="true" />
                  {PERSON.statusBadge}
                </span>
              </StaggerItem>
              <StaggerItem mode="left">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/18 bg-[#FFFEFA]/90 px-4 py-1.5 text-[0.9rem] font-medium text-[#26332D]">
                  <MapPin className="h-4 w-4 text-[#9E5532]" aria-hidden="true" />
                  {PERSON.location} · {PERSON.remoteNote}
                </span>
              </StaggerItem>
            </StaggerContainer>

            <RevealText
              immediate
              variant="directional"
              direction="left"
              delay={0.14}
              duration={0.55}
              as="p"
              className="mt-6 text-[0.95rem] font-bold uppercase tracking-[0.14em] text-[#9E5532]"
            >
              {PERSON.name}
            </RevealText>

            {/* Masked vertical roll per headline line + subtle light sweep across specialization focus */}
            <h1
              aria-label={PERSON.positioningHeadline}
              className="mt-3 font-display font-normal text-[#26332D]"
            >
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: '105%', opacity: 0.2 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, delay: 0.18, ease: SHARP_CINEMATIC_EASE }}
                >
                  {headlinePrimary}
                </motion.span>
              </span>

              {headlineSecondary && (
                <span className="mt-1 block overflow-hidden">
                  <motion.span
                    className="block text-[#244B3C]"
                    initial={reduced ? false : { y: '105%', opacity: 0.1 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.72, delay: 0.32, ease: SHARP_CINEMATIC_EASE }}
                  >
                    <LightSweep immediate delay={0.75} tone="gold">
                      {headlineSecondary}
                    </LightSweep>
                  </motion.span>
                </span>
              )}
            </h1>

            <RevealText
              immediate
              variant="words"
              text={PERSON.supportingDescription}
              delay={0.38}
              stagger={0.025}
              as="p"
              className="mt-5 max-w-2xl text-[1.1rem] leading-[1.7] text-[#26332D]"
            />

            {/* Primary First-Screen Action Buttons: Download Resume, GitHub, LinkedIn, Email */}
            <StaggerContainer
              immediate
              stagger={0.075}
              delay={0.48}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <StaggerItem mode="up">
                <a
                  href={PERSON.links.cvPdf}
                  download="Banoth_Anil_Kumar_CV.pdf"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-3 text-[0.95rem] font-semibold text-[#F6F4EC] shadow-[0_10px_24px_-6px_rgba(36,75,60,0.35)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1B3B2F] hover:shadow-[0_14px_28px_-6px_rgba(36,75,60,0.45)]"
                >
                  <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </StaggerItem>

              <StaggerItem mode="up">
                <a
                  href={PERSON.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA]/95 px-5 py-3 text-[0.95rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
                >
                  <GitHubIcon className="h-4 w-4 text-[#244B3C] transition-transform duration-200 group-hover:scale-110" />
                  <span>GitHub</span>
                </a>
              </StaggerItem>

              <StaggerItem mode="up">
                <a
                  href={PERSON.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA]/95 px-5 py-3 text-[0.95rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#244B3C] transition-transform duration-200 group-hover:scale-110" />
                  <span>LinkedIn</span>
                </a>
              </StaggerItem>

              <StaggerItem mode="up">
                <a
                  href={`mailto:${PERSON.email}`}
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#C57C56]/45 bg-[#F5E7DF]/90 px-5 py-3 text-[0.95rem] font-semibold text-[#8F4624] transition duration-200 hover:-translate-y-0.5 hover:border-[#9E5532] hover:bg-[#F5E7DF]"
                >
                  <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <span>Email</span>
                </a>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right Column: Portrait Card with Blur-to-Clear Scale Entrance & Scroll Parallax */}
          <motion.div
            style={{ y: portraitParallaxY }}
            initial={
              reduced
                ? false
                : {
                    opacity: 0,
                    scale: 0.96,
                    y: isMobile ? 16 : 26,
                    filter: isMobile ? 'blur(0px)' : 'blur(6px)',
                  }
            }
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="animate-float-gentle mx-auto max-w-md rounded-3xl border border-[#244B3C]/15 bg-[#FFFEFA]/94 p-4 shadow-[0_24px_54px_-16px_rgba(36,75,60,0.2)] backdrop-blur-md sm:p-5">
              <div className="overflow-hidden rounded-2xl border border-[#244B3C]/10 bg-[#DDE8D9]/40">
                <picture>
                  <source srcSet="/assets/profile/anil-portrait.webp" type="image/webp" />
                  <img
                    src={PERSON.photoUrl}
                    alt="Portrait of Banoth Anil Kumar outdoors framed by green trees"
                    width={576}
                    height={1279}
                    fetchPriority="high"
                    className="h-[320px] w-full object-cover object-[50%_46%] transition-transform duration-700 hover:scale-[1.03] sm:h-[380px]"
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
                  className="group inline-flex items-center gap-1 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3.5 py-1.5 text-[0.88rem] font-semibold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-[#F6F4EC]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
