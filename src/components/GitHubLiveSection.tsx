import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, GitBranch, GitCommitHorizontal } from 'lucide-react';
import { PERSON } from '../data/profile';
import { formatRelativeTime, type GitHubRepoSummary, type TelemetrySource } from '../services/githubService';
import { GitHubIcon } from './BrandIcons';
import { AllRepositoriesSection } from './AllRepositoriesSection';

/**
 * Compact GitHub Activity Snapshot (`#github-live`):
 * Public repository count, main languages, recent repositories, and clear live vs cached/fallback indicator.
 * Full searchable repository catalog sits cleanly in an expandable secondary archive.
 */
export function GitHubLiveSection({
  repos,
  source,
  loading,
}: {
  repos: GitHubRepoSummary[];
  source: TelemetrySource;
  loading: boolean;
}) {
  const [archiveOpen, setArchiveOpen] = useState(false);

  const visibleRepos = useMemo(() => {
    return repos.filter((r) => {
      if (/blackcoffer|customer-data-analysis/i.test(r.name)) return false;
      if (r.fork) return false;
      if (r.sizeKb === 0 && !r.description && !r.homepage) return false;
      return true;
    });
  }, [repos]);

  const topLanguages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of visibleRepos) {
      const lang = r.language || 'Other';
      counts.set(lang, (counts.get(lang) ?? 0) + 1);
    }
    const total = Math.max(visibleRepos.length, 1);
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({
        name,
        count,
        pct: Math.round((count / total) * 100),
      }));
  }, [visibleRepos]);

  const recentActivity = useMemo(
    () =>
      [...visibleRepos]
        .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime())
        .slice(0, 5),
    [visibleRepos],
  );

  const sourceLabel = loading
    ? 'Checking GitHub API…'
    : source === 'live'
      ? 'Live GitHub API Data'
      : source === 'cache'
        ? 'Cached GitHub Data (15m TTL)'
        : 'Static Fallback Snapshot (API Rate-Limited / Offline)';

  return (
    <div id="github-live" className="space-y-6">
      <div className="landscape-card rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub Snapshot · @{PERSON.githubHandle}</span>
            </p>
            <h3 className="mt-2 font-display text-2xl font-normal text-[#26332D] sm:text-3xl">
              Open Source Footprint &amp; Languages
            </h3>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-[0.84rem] font-semibold ${
              source === 'live'
                ? 'border-[#244B3C]/25 bg-[#DDE8D9] text-[#244B3C]'
                : 'border-[#C57C56]/35 bg-[#F5E7DF] text-[#8F4624]'
            }`}
          >
            {sourceLabel}
          </span>
        </div>

        {/* Compact Summary Row */}
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4">
            <div className="text-[0.84rem] font-semibold uppercase tracking-wider text-[#54635A]">
              Public Original Repos
            </div>
            <div className="mt-1 font-serif text-3xl font-medium text-[#244B3C]">
              {visibleRepos.length}
            </div>
            <div className="mt-0.5 text-[0.88rem] text-[#54635A]">Non-fork repositories</div>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4">
            <div className="text-[0.84rem] font-semibold uppercase tracking-wider text-[#54635A]">
              Live Deployed URLs
            </div>
            <div className="mt-1 font-serif text-3xl font-medium text-[#26332D]">
              {visibleRepos.filter((r) => Boolean(r.homepage)).length}
            </div>
            <div className="mt-0.5 text-[0.88rem] text-[#54635A]">Repos with verified homepage links</div>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4">
            <div className="text-[0.84rem] font-semibold uppercase tracking-wider text-[#54635A]">
              Main Languages
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {topLanguages.slice(0, 4).map((l) => (
                <span
                  key={l.name}
                  className="rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-2.5 py-0.5 text-[0.86rem] font-semibold text-[#26332D]"
                >
                  {l.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Language Bars + Recent Repositories */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 lg:col-span-5">
            <div className="flex items-center gap-2 text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
              <GitBranch className="h-4 w-4" aria-hidden="true" />
              <span>Language Share (By Repo Count)</span>
            </div>
            <div className="mt-4 space-y-3">
              {topLanguages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-[0.9rem] font-medium">
                    <span className="text-[#26332D]">{lang.name}</span>
                    <span className="font-mono text-[0.84rem] text-[#54635A]">
                      {lang.count} repos ({lang.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEDE2]">
                    <div
                      className="h-full rounded-full bg-[#244B3C]"
                      style={{ width: `${Math.max(lang.pct, 6)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
                <GitCommitHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Recent Repositories</span>
              </div>
              <a
                href={PERSON.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.9rem] font-semibold text-[#9E5532] hover:underline"
              >
                View GitHub Profile ↗
              </a>
            </div>

            <div className="mt-4 space-y-2.5">
              {recentActivity.map((repo) => (
                <div
                  key={repo.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#244B3C]/10 bg-[#F6F4EC]/75 px-3.5 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="truncate text-[0.94rem] font-bold text-[#26332D] hover:text-[#244B3C] hover:underline"
                      >
                        {repo.name}
                      </a>
                      <span className="rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-2.5 py-0.5 font-mono text-[0.82rem] text-[#244B3C]">
                        {repo.language}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[0.88rem] text-[#54635A]">
                      {repo.description || `Public ${repo.language} repository`}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 text-[0.84rem] text-[#54635A]">
                    <span className="font-mono">{formatRelativeTime(repo.pushedAt)}</span>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-2.5 py-0.5 font-semibold text-[#244B3C] hover:bg-[#244B3C] hover:text-[#F6F4EC]"
                      >
                        <span>Live</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Secondary Expandable Archive Trigger */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#244B3C]/12 pt-5">
          <p className="text-[0.94rem] text-[#54635A]">
            Want to browse all {visibleRepos.length} repositories by language or keyword?
          </p>
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#FFFEFA] px-4 py-2 text-[0.9rem] font-semibold text-[#244B3C] transition hover:border-[#244B3C] hover:bg-[#DDE8D9]/50"
          >
            <span>{archiveOpen ? 'Hide Full Repository Explorer' : `Browse All ${visibleRepos.length} Repositories`}</span>
            {archiveOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {archiveOpen && <AllRepositoriesSection repos={repos} />}
    </div>
  );
}
