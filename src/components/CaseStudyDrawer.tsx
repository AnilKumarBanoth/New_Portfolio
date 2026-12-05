import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ExternalLink, Share2, X } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { WorkflowFlowchart } from './WorkflowFlowchart';
import { AssetImageFrame } from './AssetImageFrame';
import { useStudio } from '../context/StudioContext';

export function CaseStudyDrawer() {
  const { activeCaseStudy, closeCaseStudy } = useStudio();
  const [copiedLink, setCopiedLink] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeCaseStudy) {
      closeBtnRef.current?.focus();
    }
  }, [activeCaseStudy]);

  if (!activeCaseStudy) return null;

  const copyProjectLink = async () => {
    try {
      const url = `${window.location.origin}/projects/${activeCaseStudy.slug}`;
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#26332D]/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${activeCaseStudy.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCaseStudy();
      }}
    >
      <div className="flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-[#244B3C]/15 bg-[#F6F4EC] p-6 text-[#26332D] shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3 py-0.5 text-[0.85rem] font-semibold text-[#244B3C]">
                {activeCaseStudy.category}
              </span>
              <span className="rounded-full border border-[#C57C56]/35 bg-[#F5E7DF] px-3 py-0.5 text-[0.85rem] font-semibold text-[#8F4624]">
                {activeCaseStudy.status}
              </span>
              <span className="text-[0.88rem] text-[#54635A]">{activeCaseStudy.originNote}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-normal text-[#26332D]">
              {activeCaseStudy.title}
            </h2>
            <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[#3D4E45]">
              {activeCaseStudy.subtitle}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeCaseStudy}
            className="rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] p-2.5 text-[#3D4E45] transition hover:border-[#244B3C] hover:text-[#244B3C]"
            aria-label="Close case study drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href={activeCaseStudy.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-1.5 text-[0.9rem] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
          >
            <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
            <span>GitHub</span>
          </a>
          {activeCaseStudy.liveUrl && (
            <a
              href={activeCaseStudy.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#244B3C] px-4 py-1.5 text-[0.9rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Application</span>
            </a>
          )}
          <button
            type="button"
            onClick={copyProjectLink}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/18 bg-[#FFFEFA] px-3.5 py-1.5 text-[0.9rem] font-medium text-[#3D4E45] hover:border-[#244B3C]"
          >
            {copiedLink ? (
              <Check className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
            )}
            <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
          </button>
          <Link
            to={`/projects/${activeCaseStudy.slug}`}
            onClick={closeCaseStudy}
            className="ml-auto inline-flex items-center gap-1 text-[0.9rem] font-semibold text-[#244B3C] hover:underline"
          >
            <span>Open Full Page</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-5">
          <ProjectVisualPreview kind={activeCaseStudy.visualKind} tall />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4">
            <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
              Problem / Use Case
            </h3>
            <p className="mt-2 text-[0.98rem] leading-relaxed text-[#3D4E45]">{activeCaseStudy.problem}</p>
          </div>
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4">
            <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
              My Contribution
            </h3>
            <p className="mt-2 text-[0.98rem] font-semibold text-[#26332D]">{activeCaseStudy.role}</p>
            <p className="mt-1.5 text-[0.96rem] leading-relaxed text-[#3D4E45]">
              {activeCaseStudy.contribution}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
          <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
            Database &amp; Backend Implementation
          </h3>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-[#3D4E45]">
            {activeCaseStudy.databaseImplementation}
          </p>
        </div>

        <div className="mt-4">
          <WorkflowFlowchart steps={activeCaseStudy.architectureSteps} />
        </div>

        <div className="mt-4 rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
          <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
            Technical Decisions, Challenges &amp; Learnings
          </h3>
          <ul className="mt-3 space-y-2 text-[0.98rem] leading-relaxed text-[#3D4E45]">
            {activeCaseStudy.decisions.map((dec) => (
              <li key={dec} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C57C56]" />
                <span>{dec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#244B3C]/10 bg-[#EFEDE2]/75 p-3.5 text-[0.92rem]">
              <div className="font-bold uppercase tracking-wider text-[#9E5532]">Challenges</div>
              <p className="mt-1 leading-relaxed text-[#3D4E45]">{activeCaseStudy.challenges}</p>
            </div>
            <div className="rounded-xl border border-[#244B3C]/15 bg-[#DDE8D9]/55 p-3.5 text-[0.92rem]">
              <div className="font-bold uppercase tracking-wider text-[#244B3C]">What I Learned</div>
              <p className="mt-1 leading-relaxed text-[#26332D]">{activeCaseStudy.learned}</p>
            </div>
          </div>

          <div className="landscape-code-panel mt-4 rounded-xl p-4">
            <div className="font-mono text-[0.88rem] font-semibold text-[#A8C5C7]">
              {activeCaseStudy.codeArtifactTitle}
            </div>
            <pre className="mt-2 overflow-x-auto font-mono text-[0.86rem] leading-relaxed text-[#F6F4EC]">
              <code>{activeCaseStudy.codeArtifactSnippet}</code>
            </pre>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5">
          <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
            Screenshots &amp; Visual Tracking
          </h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {activeCaseStudy.gallerySlots.map((slot) => (
              <AssetImageFrame
                key={slot.assetPath}
                src={slot.assetPath}
                alt={slot.alt}
                label={slot.label}
                hint={slot.hint}
                className="h-44"
              />
            ))}
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/55 p-5">
          <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
            Outcome &amp; Technologies Used
          </h3>
          <p className="mt-2 text-[1.02rem] font-semibold text-[#26332D]">{activeCaseStudy.result}</p>
          <p className="mt-1 text-[0.98rem] leading-relaxed text-[#3D4E45]">{activeCaseStudy.outcome}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {activeCaseStudy.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-3 py-1 text-[0.88rem] font-medium text-[#26332D]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
