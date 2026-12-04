import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy, type ProjectCategory, type ProjectStatus } from '../data/projects';
import { useStudio } from '../context/StudioContext';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisualPreview } from './ProjectVisualPreview';

type FilterTabId = 'All' | ProjectCategory;

const FILTER_TABS: FilterTabId[] = ['All', 'Database & Backend', 'Full-Stack'];

const STATUS_BADGE_STYLES: Record<ProjectStatus, string> = {
  'Live Application': 'border-[#244B3C]/25 bg-[#DDE8D9] text-[#244B3C]',
  'GitHub Project': 'border-[#879F83]/40 bg-[#EFF5F4] text-[#26332D]',
  'Personal Project': 'border-[#879F83]/40 bg-[#EFEDE2] text-[#26332D]',
};

function FeaturedSpotlightCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}) {
  return (
    <article className="landscape-card overflow-hidden rounded-3xl p-5 sm:p-7">
      <div className="grid items-center gap-7 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProjectVisualPreview kind={project.visualKind} tall />
        </div>

        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#C57C56]/40 bg-[#F5E7DF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8F4624]">
                Featured · {project.category}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                  STATUS_BADGE_STYLES[project.status]
                }`}
              >
                {project.status}
              </span>
              <span className="ml-auto font-mono text-xs text-[#54635A]">{project.year}</span>
            </div>

            <h3 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs font-semibold text-[#244B3C]">Role: {project.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#3D4E45] sm:text-base">
              {project.subtitle}
            </p>
            <p className="mt-2 rounded-xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 px-3 py-2 text-xs text-[#3D4E45]">
              <strong className="text-[#244B3C]">Data Layer:</strong> {project.databaseImplementation}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#244B3C]/12 bg-[#F6F4EC] px-2.5 py-1 text-[11px] font-medium text-[#3D4E45]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#244B3C]/10 pt-5">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#244B3C] px-5 py-2 text-xs font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Case Study</span>
            </button>

            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-2 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
            >
              <span>Full Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <div className="ml-auto flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D4E45] transition hover:text-[#244B3C]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E5532] hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}) {
  return (
    <article className="landscape-card group flex flex-col justify-between rounded-3xl p-5">
      <div>
        <ProjectVisualPreview kind={project.visualKind} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] px-2.5 py-0.5 text-[11px] font-semibold text-[#244B3C]">
            {project.category}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
              STATUS_BADGE_STYLES[project.status]
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#26332D] transition group-hover:text-[#244B3C]">
          {project.title}
        </h3>
        <p className="mt-1 text-[11px] font-semibold text-[#54635A]">{project.role}</p>
        <p className="mt-2 text-sm leading-relaxed text-[#3D4E45]">{project.subtitle}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#244B3C]/12 bg-[#F6F4EC] px-2.5 py-0.5 text-[11px] font-medium text-[#3D4E45]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#244B3C]/10 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#244B3C] px-4 py-1.5 text-xs font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case Study</span>
          </button>
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-3 py-1.5 text-[11px] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
          >
            <span>Full Page</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D4E45] transition hover:text-[#244B3C]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#9E5532] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { openCaseStudy } = useStudio();
  const [selectedCategory, setSelectedCategory] = useState<FilterTabId>('All');
  const [showAllGrid, setShowAllGrid] = useState(true);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) => p.category === selectedCategory || p.tags.includes(selectedCategory),
    );
  }, [selectedCategory]);

  const spotlight = filteredProjects[0];
  const supporting = filteredProjects.slice(1, 3);
  const additional = filteredProjects.slice(3);

  return (
    <section id="featured-projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-6 sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
            Selected Software Projects
          </p>
          <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
            Database, Backend &amp; Full-Stack Engineering
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#54635A] sm:text-base">
            Curated from inspected GitHub repositories—highlighting SQL schemas, indexing,
            backend APIs, security checks, and full-stack applications.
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
                className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                    : 'border-[#244B3C]/18 bg-[#FFFEFA] text-[#3D4E45] hover:border-[#244B3C]/45'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1 Large Featured Project */}
      {spotlight && (
        <div className="mt-8">
          <FeaturedSpotlightCard project={spotlight} onOpenCaseStudy={openCaseStudy} />
        </div>
      )}

      {/* 2 Supporting Project Cards */}
      {supporting.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {supporting.map((project) => (
            <ProjectCard key={project.slug} project={project} onOpenCaseStudy={openCaseStudy} />
          ))}
        </div>
      )}

      {/* Additional Engineering Repositories */}
      {additional.length > 0 && (
        <div className="mt-8">
          <div className="landscape-card flex items-center justify-between gap-4 rounded-2xl px-5 py-4">
            <div>
              <h3 className="font-serif text-xl font-medium text-[#26332D]">
                Additional Backend &amp; Full-Stack Projects
              </h3>
              <p className="text-xs text-[#54635A]">
                FastAPI + MongoDB attendance analytics, Java Spring Boot HR, and MERN TaskFlow Pro
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllGrid((prev) => !prev)}
              aria-expanded={showAllGrid}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-1.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
            >
              <span>{showAllGrid ? 'Collapse' : `Show ${additional.length} More`}</span>
              {showAllGrid ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          {showAllGrid && (
            <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {additional.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onOpenCaseStudy={openCaseStudy}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
