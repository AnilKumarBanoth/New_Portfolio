import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CheckCircle2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy, type ProjectCategory, type ProjectStatus } from '../data/projects';
import { useStudio } from '../context/StudioContext';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { GitHubLiveSection } from './GitHubLiveSection';
import type { GitHubRepoSummary, TelemetrySource } from '../services/githubService';

type FilterTabId = 'All' | ProjectCategory;

const FILTER_TABS: FilterTabId[] = ['All', 'Database & Backend', 'Full-Stack'];

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
  'Live Application': 'border-[#244B3C]/25 bg-[#DDE8D9] text-[#244B3C]',
  'GitHub Project': 'border-[#879F83]/40 bg-[#EFF5F4] text-[#26332D]',
  'Personal Project': 'border-[#879F83]/40 bg-[#EFEDE2] text-[#26332D]',
};

function ProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}) {
  return (
    <article className="landscape-card card-tilt-3d group flex flex-col justify-between rounded-3xl p-6">
      <div>
        <ProjectVisualPreview kind={project.visualKind} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#244B3C]/18 bg-[#EFEDE2] px-3 py-1 text-[0.88rem] font-semibold text-[#244B3C]">
            {project.category}
          </span>
          <span
            className={`rounded-full border px-3 py-1 text-[0.88rem] font-semibold ${
              STATUS_BADGE_STYLES[project.status]
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-serif font-medium text-[#26332D] transition group-hover:text-[#244B3C]">
          {project.title}
        </h3>

        {/* One-line problem statement */}
        <p className="mt-2 text-[1.05rem] font-medium leading-[1.6] text-[#26332D]">
          {project.subtitle}
        </p>

        {/* 2 to 3 result bullets */}
        <ul className="mt-4 space-y-2 text-[0.95rem] leading-[1.6] text-[#3D4E45]">
          {project.engineeringMetrics.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-1 h-4 w-4 shrink-0 text-[#244B3C]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#244B3C]/15 bg-[#F6F4EC] px-3 py-1 text-[0.88rem] font-medium text-[#26332D]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Live Demo, GitHub & Case Study buttons */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#244B3C]/12 pt-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#244B3C] px-4 py-2 text-[0.9rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        )}

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#244B3C]/22 bg-[#FFFEFA] px-4 py-2 text-[0.9rem] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
        >
          <GitHubIcon className="h-4 w-4 text-[#244B3C]" />
          <span>GitHub</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9]/80 px-4 py-2 text-[0.9rem] font-semibold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-[#F6F4EC]"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Case Study</span>
        </button>

        <Link
          to={`/projects/${project.slug}`}
          aria-label={`Open full case study page for ${project.title}`}
          className="ml-auto inline-flex min-h-[42px] items-center gap-1 rounded-full px-3 py-2 text-[0.9rem] font-semibold text-[#9E5532] hover:underline"
        >
          <span>Details</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function ProjectsSection({
  repos,
  source,
  loading,
}: {
  repos: GitHubRepoSummary[];
  source: TelemetrySource;
  loading: boolean;
}) {
  const { openCaseStudy } = useStudio();
  const [selectedCategory, setSelectedCategory] = useState<FilterTabId>('All');
  const [showGithubActivity, setShowGithubActivity] = useState(false);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) => p.category === selectedCategory || p.tags.includes(selectedCategory),
    );
  }, [selectedCategory]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-6 sm:p-8">
        <div>
          <p className="text-[0.9rem] font-bold uppercase tracking-[0.16em] text-[#9E5532]">
            Selected Projects
          </p>
          <h2 className="mt-2 font-display font-normal text-[#26332D]">
            Full-Stack, Backend &amp; Database Engineering
          </h2>
          <p className="mt-3 max-w-2xl text-[1.05rem] leading-[1.7] text-[#3D4E45]">
            My 6 strongest inspected GitHub projects—each linking to source code, real SQL/schema
            diagrams, and live deployments where available.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by discipline"
        >
          {FILTER_TABS.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(tab)}
                className={`min-h-[44px] rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition ${
                  active
                    ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                    : 'border-[#244B3C]/20 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Balanced 2-Column Grid of Top 6 Projects */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpenCaseStudy={openCaseStudy} />
        ))}
      </div>

      {/* Collapsible GitHub Activity & Full Repo Catalog */}
      <div className="mt-8">
        <div className="landscape-card flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-4">
          <div>
            <h3 className="font-serif font-medium text-[#26332D]">
              GitHub Activity &amp; Repository Archive
            </h3>
            <p className="text-[0.95rem] text-[#4E5E55]">
              Inspect language breakdown, recent commits, and additional public repositories.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowGithubActivity((prev) => !prev)}
            aria-expanded={showGithubActivity}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA] px-5 py-2 text-[0.92rem] font-semibold text-[#244B3C] transition hover:border-[#244B3C]"
          >
            <span>{showGithubActivity ? 'Hide GitHub Snapshot' : 'Show GitHub Snapshot'}</span>
            {showGithubActivity ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {showGithubActivity && (
          <div className="mt-6">
            <GitHubLiveSection repos={repos} source={source} loading={loading} />
          </div>
        )}
      </div>
    </section>
  );
}
