import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ExternalLink, Share2 } from 'lucide-react';
import { GitHubIcon } from '../components/BrandIcons';
import { PROJECTS } from '../data/projects';
import { useStudio } from '../context/StudioContext';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';
import { WorkflowFlowchart } from '../components/WorkflowFlowchart';
import { AssetImageFrame } from '../components/AssetImageFrame';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { markExplored } = useStudio();
  const [copiedUrl, setCopiedUrl] = useState(false);

  const project = PROJECTS.find((p) => p.slug === slug);

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (project) {
      document.title = `${project.title} — Banoth Anil Kumar`;
      markExplored('case-study');
    }
  }, [project, markExplored]);

  if (!project) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <div className="landscape-card rounded-3xl p-8">
          <p className="text-[0.88rem] font-bold uppercase tracking-widest text-[#9E5532]">
            Case Study Not Found
          </p>
          <h1 className="mt-3 font-display text-4xl font-normal text-[#26332D]">
            This project route does not exist
          </h1>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#244B3C] px-6 py-3 text-[0.95rem] font-semibold text-[#F6F4EC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA]/90 px-4 py-2 text-[0.9rem] font-semibold text-[#3D4E45] backdrop-blur-sm transition hover:border-[#244B3C] hover:text-[#244B3C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Projects</span>
      </Link>

      <header className="landscape-card mt-6 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3 py-1 text-[0.88rem] font-semibold text-[#244B3C]">
            {project.category}
          </span>
          <span className="rounded-full border border-[#C57C56]/40 bg-[#F5E7DF] px-3 py-1 text-[0.88rem] font-semibold text-[#8F4624]">
            {project.status}
          </span>
          <span className="text-[0.88rem] text-[#54635A]">
            {project.originNote} · {project.year}
          </span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-normal text-[#26332D] sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-[1.05rem] leading-relaxed text-[#3D4E45]">
          {project.subtitle}
        </p>

        <div className="mt-6">
          <ProjectVisualPreview kind={project.visualKind} tall />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-2 text-[0.92rem] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
          >
            <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
            <span>GitHub Repository</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#244B3C] px-5 py-2 text-[0.92rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>Live Application</span>
            </a>
          )}
          <button
            type="button"
            onClick={copyShareUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-2 text-[0.92rem] font-medium text-[#3D4E45] hover:border-[#244B3C]"
          >
            {copiedUrl ? (
              <Check className="h-3.5 w-3.5 text-[#244B3C]" aria-hidden="true" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-[#244B3C]" aria-hidden="true" />
            )}
            <span>{copiedUrl ? 'Case Study URL Copied' : 'Copy Share Link'}</span>
          </button>
        </div>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="landscape-card rounded-3xl p-6">
          <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#9E5532]">
            1. Problem &amp; Use Case
          </h2>
          <p className="mt-3 text-[1.02rem] leading-relaxed text-[#3D4E45]">{project.problem}</p>
        </section>

        <section className="landscape-card rounded-3xl p-6">
          <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#244B3C]">
            2. My Actual Contribution
          </h2>
          <p className="mt-3 text-[1.05rem] font-bold text-[#26332D]">{project.role}</p>
          <p className="mt-2 text-[1.02rem] leading-relaxed text-[#3D4E45]">{project.contribution}</p>
        </section>
      </div>

      <section className="landscape-card mt-6 rounded-3xl p-6">
        <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#244B3C]">
          3. Database &amp; Backend Implementation
        </h2>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-[#3D4E45]">
          {project.databaseImplementation}
        </p>

        <ol className="mt-5 space-y-3 text-[1.02rem] leading-relaxed text-[#3D4E45]">
          {project.process.map((step, i) => (
            <li key={step} className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#DDE8D9] font-mono text-[0.88rem] font-bold text-[#244B3C]">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-6">
        <WorkflowFlowchart steps={project.architectureSteps} />
      </section>

      <section className="landscape-card mt-6 rounded-3xl p-6">
        <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#9E5532]">
          4. Technical Decisions, Challenges &amp; Learnings
        </h2>
        <ul className="mt-4 space-y-2.5 text-[1.02rem] leading-relaxed text-[#3D4E45]">
          {project.decisions.map((d) => (
            <li key={d} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C57C56]" />
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4 text-[0.98rem]">
            <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
              Challenges Encountered
            </h3>
            <p className="mt-2 leading-relaxed text-[#3D4E45]">{project.challenges}</p>
          </div>
          <div className="rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/55 p-4 text-[0.98rem]">
            <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
              What I Learned
            </h3>
            <p className="mt-2 leading-relaxed text-[#26332D]">{project.learned}</p>
          </div>
        </div>

        <div className="landscape-code-panel mt-5 rounded-2xl p-4 sm:p-5">
          <div className="font-mono text-[0.9rem] font-semibold text-[#A8C5C7]">
            {project.codeArtifactTitle}
          </div>
          <pre className="mt-2.5 overflow-x-auto font-mono text-[0.88rem] leading-relaxed text-[#F6F4EC]">
            <code>{project.codeArtifactSnippet}</code>
          </pre>
        </div>
      </section>

      <section className="landscape-card mt-6 rounded-3xl p-6">
        <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#244B3C]">
          5. Application Screenshots &amp; Visual Proof
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {project.gallerySlots.map((slot) => (
            <AssetImageFrame
              key={slot.assetPath}
              src={slot.assetPath}
              alt={slot.alt}
              label={slot.label}
              hint={slot.hint}
              className="h-52"
            />
          ))}
        </div>
      </section>

      <section className="landscape-card mt-6 rounded-3xl p-6">
        <h2 className="text-[0.9rem] font-bold uppercase tracking-wider text-[#244B3C]">
          6. Outcome &amp; Technologies Used
        </h2>
        <p className="mt-2 text-[1.08rem] font-bold leading-relaxed text-[#26332D]">{project.result}</p>
        <p className="mt-1.5 text-[1.02rem] leading-relaxed text-[#3D4E45]">{project.outcome}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] px-3 py-1 text-[0.88rem] font-semibold text-[#26332D]"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
