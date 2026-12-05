import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Award,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Eye,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { TechIcon } from './TechIcons';
import {
  CERTIFICATIONS,
  EDUCATION,
  PERSON,
  SKILL_GROUPS,
  type SkillLevelTag,
} from '../data/profile';
import { FIGMA_PROJECTS } from '../data/figmaShowcase';
import { useStudio } from '../context/StudioContext';
import {
  EDITORIAL_EASE,
  LightSweep,
  RevealText,
  SCENE_VIEWPORT,
  SectionReveal,
  SHARP_CINEMATIC_EASE,
  StaggerContainer,
  StaggerItem,
  useMotionTier,
} from './animations';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#244B3C]/12 bg-transparent py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal scene="horizon-curtain" className="landscape-card rounded-3xl p-6 sm:p-8">
          <RevealText
            variant="directional"
            direction="left"
            as="p"
            className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-[#9E5532]"
          >
            About
          </RevealText>
          <RevealText
            variant="mask"
            maskAxis="horizontal"
            delay={0.08}
            as="h2"
            className="mt-2 font-display font-normal text-[#26332D]"
          >
            Engineering web applications backed by solid SQL &amp; database habits.
          </RevealText>
          <RevealText
            variant="blur"
            delay={0.16}
            as="p"
            className="mt-3 text-[1.05rem] leading-[1.7] text-[#26332D]"
          >
            I am a Computer Science &amp; Engineering graduate (B.Tech 2026, Lovely Professional
            University) aiming for Software Trainee, Junior Software Engineer, and Database roles.
            During my internship at Vision Waves Technologies (Jun–Aug 2026), I worked across MySQL,
            InnoDB Cluster, ClickHouse, PostgreSQL, backups, and Linux/Kubernetes diagnostics—and I
            apply those data modeling habits directly in my React, Node.js, FastAPI, and Spring Boot
            projects.
          </RevealText>
          <RevealText
            variant="directional"
            direction="up"
            delay={0.22}
            as="p"
            className="mt-4 rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/85 px-4 py-3 text-[0.95rem] leading-[1.6] text-[#3D4E45]"
          >
            <strong className="text-[#26332D]">Additional Work Note:</strong> {PERSON.partTimeNote}
          </RevealText>
        </SectionReveal>
      </div>
    </section>
  );
}

const LEVEL_STYLES: Record<SkillLevelTag, string> = {
  'Used Directly': 'border-[#244B3C]/30 bg-[#DDE8D9] text-[#244B3C] font-bold',
  Working: 'border-[#879F83]/45 bg-[#EFF5F4] text-[#26332D] font-semibold',
  Explored: 'border-[#C57C56]/35 bg-[#F5E7DF] text-[#8F4624] font-medium',
};

export function SkillsSection() {
  const [designPreviewOpen, setDesignPreviewOpen] = useState(false);
  const { reduced, isMobile } = useMotionTier();

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-[#244B3C]/12 bg-gradient-to-b from-[#DDE8D9]/45 via-[#EFF5F4]/60 to-[#F6F4EC]/35 py-14 sm:py-18"
    >
      {/* Subtle animated blueprint grid overlay */}
      {!isMobile && (
        <motion.div
          aria-hidden="true"
          initial={reduced ? false : { opacity: 0 }}
          whileInView={{ opacity: 0.65 }}
          viewport={SCENE_VIEWPORT}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#244B3C_0.85px,transparent_0.85px)] [background-size:26px_26px] opacity-30"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#244B3C]/10 pb-5">
            <div>
              <RevealText
                variant="directional"
                direction="left"
                as="p"
                className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-[#244B3C]"
              >
                Technical Skills
              </RevealText>
              <RevealText
                variant="mask"
                maskAxis="vertical"
                delay={0.08}
                as="h2"
                className="mt-2 font-display font-normal text-[#26332D]"
              >
                Languages, Stack &amp; Database Tools
              </RevealText>
            </div>
            <StaggerContainer stagger={0.06} delay={0.12} className="flex flex-wrap items-center gap-4 text-[0.9rem]">
              <StaggerItem mode="scale">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#244B3C]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#244B3C]" /> Used Directly
                </span>
              </StaggerItem>
              <StaggerItem mode="scale">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#26332D]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#879F83]" /> Working
                </span>
              </StaggerItem>
              <StaggerItem mode="scale">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#8F4624]">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C57C56]" /> Explored
                </span>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* 5 Requested Categories: Languages, Frontend, Backend, Databases, Tools */}
          <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((grp, grpIdx) => (
              <motion.div
                key={grp.id}
                initial={
                  reduced
                    ? false
                    : {
                        opacity: 0,
                        y: isMobile ? 16 : 24,
                        scale: 0.96,
                      }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={SCENE_VIEWPORT}
                transition={{
                  duration: 0.58,
                  delay: Math.min(grpIdx * 0.08, 0.32),
                  ease: EDITORIAL_EASE,
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 shadow-xs transition duration-250 hover:-translate-y-0.5 hover:border-[#244B3C]/30"
              >
                <div>
                  <RevealText
                    variant="directional"
                    direction={grpIdx % 2 === 0 ? 'left' : 'right'}
                    delay={Math.min(grpIdx * 0.06, 0.24)}
                    as="h3"
                    className="font-serif font-medium text-[#26332D]"
                  >
                    {grp.title}
                  </RevealText>
                  <p className="mt-1 text-[0.92rem] leading-[1.55] text-[#4E5E55]">{grp.summary}</p>
                  <StaggerContainer stagger={0.045} delay={0.1} className="mt-4 space-y-2.5">
                    {grp.items.map((node) => (
                      <StaggerItem key={node.name} mode="scale">
                        <div
                          title={node.detail}
                          className="group flex items-center justify-between gap-2 rounded-xl border border-[#244B3C]/10 bg-[#F6F4EC]/75 px-3 py-2 transition duration-200 hover:translate-x-1 hover:border-[#244B3C]/35 hover:bg-[#DDE8D9]/45"
                        >
                          <span className="inline-flex items-center gap-2.5 text-[0.94rem] font-semibold text-[#26332D]">
                            <TechIcon
                              name={node.icon}
                              className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                            />
                            <span>{node.name}</span>
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[0.8rem] ${
                              LEVEL_STYLES[node.level]
                            }`}
                          >
                            {node.level}
                          </span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Compact "Design skills" supporting strip (Figma & UI/UX) */}
          <SectionReveal
            scene="scale-depth"
            delay={0.12}
            className="mt-6 rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2]/90 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5E7DF] text-[#9E5532]">
                  <Palette className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[1.05rem] font-bold text-[#26332D]">
                    Design skills (Supporting Specialization)
                  </h3>
                  <p className="mt-0.5 text-[0.95rem] leading-[1.6] text-[#3D4E45]">
                    Figma · Wireframing · UI Prototyping · Visual Hierarchy — backed by the What if
                    Design UI/UX Fellowship (April 2025).
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDesignPreviewOpen((p) => !p)}
                aria-expanded={designPreviewOpen}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#244B3C]/22 bg-[#FFFEFA] px-4 py-2 text-[0.9rem] font-semibold text-[#244B3C] transition hover:border-[#244B3C]"
              >
                <span>{designPreviewOpen ? 'Hide Figma Links' : 'View Figma Prototypes'}</span>
                {designPreviewOpen ? (
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {designPreviewOpen && (
              <div className="mt-4 grid gap-3 border-t border-[#244B3C]/12 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                {FIGMA_PROJECTS.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4"
                  >
                    <div>
                      <div className="text-[0.82rem] font-bold uppercase tracking-wider text-[#9E5532]">
                        {item.domain}
                      </div>
                      <div className="mt-1 text-[0.96rem] font-bold text-[#26332D]">
                        {item.title}
                      </div>
                    </div>
                    {item.figmaPrototypeUrl ? (
                      <a
                        href={item.figmaPrototypeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-[0.88rem] font-semibold text-[#244B3C] hover:underline"
                      >
                        <span>Open Prototype</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="mt-3 text-[0.85rem] text-[#4E5E55]">Figma Design Spec</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  const { reduced, isMobile } = useMotionTier();

  return (
    <section
      id="education"
      className="overflow-x-clip border-t border-[#244B3C]/12 bg-transparent py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <SectionReveal scene="editorial-page" className="landscape-card rounded-3xl p-6 sm:p-8">
          <RevealText
            variant="directional"
            direction="left"
            as="p"
            className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-[#244B3C]"
          >
            Education &amp; Certificates
          </RevealText>
          <RevealText
            variant="mask"
            maskAxis="vertical"
            delay={0.08}
            as="h2"
            className="mt-2 font-display font-normal text-[#26332D]"
          >
            Academic Degree &amp; Verified Coursework
          </RevealText>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree + edu.institution}
                initial={
                  reduced
                    ? false
                    : {
                        opacity: 0,
                        clipPath: 'inset(0% 0% 100% 0% round 16px)',
                        y: isMobile ? 12 : 20,
                      }
                }
                whileInView={{
                  opacity: 1,
                  clipPath: 'inset(0% 0% 0% 0% round 16px)',
                  y: 0,
                }}
                viewport={SCENE_VIEWPORT}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: SHARP_CINEMATIC_EASE }}
                className="group flex items-start gap-4 rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 transition hover:border-[#244B3C]/30"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DDE8D9] text-[#244B3C] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono text-[0.9rem] font-semibold text-[#9E5532]">
                    {edu.period}
                  </span>
                  <h3 className="mt-1 font-bold text-[#26332D]">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="mt-1 text-[0.95rem] text-[#3D4E45]">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certificates settle cleanly like documents placed onto a desk */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const initialTilt = isMobile ? 0 : idx === 0 ? -1.4 : idx === 2 ? 1.4 : 0.6;
              return (
                <motion.div
                  key={cert.id}
                  initial={
                    reduced
                      ? false
                      : {
                          opacity: 0,
                          y: isMobile ? 16 : 28,
                          rotate: initialTilt,
                          scale: 0.96,
                        }
                  }
                  whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  viewport={SCENE_VIEWPORT}
                  transition={{
                    duration: 0.64,
                    delay: 0.1 + idx * 0.1,
                    ease: EDITORIAL_EASE,
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 transition duration-250 hover:-translate-y-1 hover:border-[#244B3C]/35 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
                        <Award
                          className="h-4 w-4 text-[#C57C56] transition-transform duration-300 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{cert.issuer}</span>
                      </span>
                      <span className="text-[0.85rem] font-medium text-[#4E5E55]">
                        {cert.dateOrScope}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-bold text-[#26332D]">{cert.title}</h3>
                    <p className="mt-1.5 text-[0.94rem] leading-[1.6] text-[#3D4E45]">{cert.note}</p>
                  </div>

                  <div className="mt-4 border-t border-[#244B3C]/10 pt-3 text-[0.88rem] font-medium">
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
                      <span className="text-[#4E5E55]">
                        {cert.isPendingVerification
                          ? 'Verification link tracked in docs/MISSING.md'
                          : 'Verified on CV'}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { openRecruiterBrief } = useStudio();
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('Opportunity — Software Trainee / Junior SWE / Database Role');
  const [message, setMessage] = useState('');

  const contactRef = useRef<HTMLElement>(null);
  const { reduced, isMobile } = useMotionTier();

  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'end end'],
  });
  const twilightOverlayOpacity = useTransform(scrollYProgress, [0, 0.75], [0.05, 0.58]);
  const horizonGlowX = useTransform(
    scrollYProgress,
    [0, 1],
    reduced || isMobile ? ['0%', '0%'] : ['-18%', '18%'],
  );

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
      ref={contactRef}
      id="contact"
      className="relative overflow-hidden border-t border-white/15 bg-transparent py-16 sm:py-20"
    >
      {/* Smooth evening/twilight background transition + soft drifting horizon light */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: reduced ? 0.3 : twilightOverlayOpacity }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#162C3D]/55 via-[#102436]/80 to-[#0B1D2E]/92"
      />
      {!reduced && (
        <motion.div
          aria-hidden="true"
          style={{ x: horizonGlowX }}
          className="pointer-events-none absolute -top-20 left-1/4 h-72 w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#EBC89B]/22 to-transparent blur-3xl"
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal scene="scale-depth" className="landscape-card max-w-2xl rounded-3xl p-6 sm:p-8">
          <RevealText
            variant="directional"
            direction="left"
            as="p"
            className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-[#9E5532]"
          >
            Contact
          </RevealText>
          <RevealText
            variant="mask"
            maskAxis="diagonal"
            delay={0.08}
            as="h2"
            className="mt-2 font-display font-normal text-[#26332D]"
          >
            <LightSweep tone="gold" delay={0.3}>
              Let&apos;s build something meaningful.
            </LightSweep>
          </RevealText>
          <RevealText
            variant="blur"
            delay={0.16}
            as="p"
            className="mt-3 text-[1.05rem] leading-[1.7] text-[#3D4E45]"
          >
            Open to Software Trainee, Junior Software Engineer, Full-Stack, and SQL/Database roles
            (B.Tech 2026 fresher, India &amp; remote friendly).
          </RevealText>
        </SectionReveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <StaggerContainer
            stagger={0.08}
            delay={0.1}
            className="landscape-card space-y-4 rounded-3xl p-6 lg:col-span-5"
          >
            <StaggerItem mode="left">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
                <div className="min-w-0">
                  <div className="text-[0.85rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                    Email
                  </div>
                  <a
                    href={`mailto:${PERSON.email}`}
                    className="mt-0.5 block truncate text-[1rem] font-bold text-[#26332D] hover:text-[#244B3C]"
                  >
                    {PERSON.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-3.5 py-1.5 text-[0.88rem] font-semibold text-[#26332D] transition hover:-translate-y-0.5 hover:border-[#244B3C]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </StaggerItem>

            <StaggerItem mode="left">
              <div className="flex items-center gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
                <Phone className="h-5 w-5 text-[#244B3C]" aria-hidden="true" />
                <div>
                  <div className="text-[0.85rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                    Phone
                  </div>
                  <a href="tel:+919014665940" className="text-[1rem] font-bold text-[#26332D]">
                    {PERSON.phone}
                  </a>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem mode="left">
              <div className="flex items-center gap-3 rounded-2xl border border-[#244B3C]/12 bg-[#F6F4EC] p-4">
                <MapPin className="h-5 w-5 text-[#C57C56]" aria-hidden="true" />
                <div>
                  <div className="text-[0.85rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                    Location
                  </div>
                  <div className="text-[1rem] font-bold text-[#26332D]">
                    {PERSON.location} · {PERSON.remoteNote}
                  </div>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem mode="up">
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <a
                  href={PERSON.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-[0.9rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#244B3C] transition-transform group-hover:scale-110" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PERSON.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-[0.9rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
                >
                  <GitHubIcon className="h-4 w-4 text-[#244B3C] transition-transform group-hover:scale-110" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSON.links.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] py-2.5 text-[0.9rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C] hover:bg-[#DDE8D9]/55"
                >
                  <span className="font-bold">X</span>
                  <span>Profile</span>
                </a>
              </div>
            </StaggerItem>

            <StaggerItem mode="up">
              <div className="grid gap-2.5 sm:grid-cols-2">
                <a
                  href={PERSON.links.cvPdf}
                  download="Banoth_Anil_Kumar_CV.pdf"
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#244B3C] px-4 py-3 text-[0.92rem] font-semibold text-[#F6F4EC] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1B3B2F]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={openRecruiterBrief}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-3 text-[0.92rem] font-semibold text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C]"
                >
                  <Share2 className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
                  <span>Share Brief</span>
                </button>
              </div>
            </StaggerItem>
          </StaggerContainer>

          <SectionReveal
            scene="diagonal-wipe"
            delay={0.14}
            className="landscape-card rounded-3xl p-6 lg:col-span-7"
          >
            <div className="flex items-center gap-2 text-[0.95rem] font-bold uppercase tracking-wider text-[#244B3C]">
              <Mail className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
              <span>Compose Email Draft</span>
            </div>
            <p className="mt-1.5 text-[0.94rem] leading-[1.6] text-[#4E5E55]">
              Clicking below opens your email application addressed directly to {PERSON.email}.
            </p>

            <div className="mt-5 space-y-4">
              <label className="block">
                <span className="text-[0.88rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                  Subject
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-3 text-[1rem] text-[#26332D] focus:border-[#244B3C] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-[0.88rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                  Message
                </span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview schedule, or technical inquiry..."
                  className="mt-1.5 w-full rounded-xl border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-3 text-[1rem] text-[#26332D] placeholder-[#68766D] focus:border-[#244B3C] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-2.5 text-[0.95rem] font-semibold text-[#F6F4EC] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1B3B2F]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </a>
                <a
                  href={`mailto:${PERSON.email}`}
                  className="text-[0.94rem] font-semibold text-[#244B3C] underline underline-offset-4 hover:text-[#9E5532]"
                >
                  or email {PERSON.email} directly
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { openTerminal, openRecruiterBrief, recruiterMode, toggleRecruiterMode } = useStudio();

  return (
    <footer className="border-t border-[#244B3C]/15 bg-[#F6F4EC]/94 py-8 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-[1.1rem] font-medium text-[#26332D]">
            {PERSON.name} · Software Trainee / Junior Software Engineer
          </p>
          <p className="mt-0.5 text-[0.9rem] text-[#4E5E55]">
            Hyderabad, India · Remote Friendly · Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 text-[0.9rem] font-medium text-[#26332D]">
          <button
            type="button"
            onClick={toggleRecruiterMode}
            aria-pressed={recruiterMode}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.86rem] font-semibold transition ${
              recruiterMode
                ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                : 'border-[#244B3C]/20 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]'
            }`}
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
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
