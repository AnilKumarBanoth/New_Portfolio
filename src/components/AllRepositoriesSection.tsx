import { useMemo, useState } from 'react';
import { ExternalLink, LayoutGrid, Search, Table2 } from 'lucide-react';
import { formatRelativeTime, type GitHubRepoSummary } from '../services/githubService';
import { GitHubIcon } from './BrandIcons';
import { RepoArchitectureSvg } from './RepoArchitectureSvg';

export function AllRepositoriesSection({ repos }: { repos: GitHubRepoSummary[] }) {
  const [query, setQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const cleanRepos = useMemo(
    () =>
      repos.filter(
        (r) =>
          !r.fork &&
          !/blackcoffer|customer-data-analysis/i.test(r.name) &&
          (r.sizeKb > 0 || Boolean(r.description) || Boolean(r.homepage)),
      ),
    [repos],
  );

  const languages = useMemo(() => {
    const counts = new Set<string>();
    for (const r of cleanRepos) {
      if (r.language) counts.add(r.language);
    }
    return ['All', ...Array.from(counts)];
  }, [cleanRepos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cleanRepos.filter((r) => {
      const langOk = selectedLang === 'All' || r.language === selectedLang;
      if (!langOk) return false;
      if (!q) return true;
      return `${r.name} ${r.description} ${r.language} ${r.topics.join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [cleanRepos, query, selectedLang]);

  return (
    <div id="repositories" className="landscape-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
            Repository Archive ({cleanRepos.length} Public)
          </p>
          <h4 className="mt-1 font-serif text-2xl font-medium text-[#26332D]">
            Searchable Engineering Catalog
          </h4>
        </div>

        <div className="inline-flex rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] p-1 text-[0.88rem]">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition ${
              viewMode === 'grid' ? 'bg-[#244B3C] text-[#F6F4EC]' : 'text-[#54635A]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('table')}
            aria-pressed={viewMode === 'table'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition ${
              viewMode === 'table' ? 'bg-[#244B3C] text-[#F6F4EC]' : 'text-[#54635A]'
            }`}
          >
            <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Table</span>
          </button>
        </div>
      </div>

      {/* Search & Language Filter Bar */}
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 md:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#54635A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repo name, stack, topic..."
            aria-label="Search GitHub repositories"
            className="w-full rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] py-2.5 pl-10 pr-4 text-[0.92rem] text-[#26332D] placeholder-[#54635A] focus:border-[#244B3C] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter repositories by language">
          {languages.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setSelectedLang(lang)}
              className={`rounded-full border px-3 py-1.5 text-[0.86rem] font-semibold transition ${
                selectedLang === lang
                  ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                  : 'border-[#244B3C]/15 bg-[#FFFEFA] text-[#3D4E45] hover:border-[#244B3C]/40'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((repo) => (
            <article
              key={repo.name}
              className="flex flex-col justify-between rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4 transition hover:border-[#244B3C]/35"
            >
              <div>
                <RepoArchitectureSvg repo={repo} />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <h5 className="truncate text-[0.98rem] font-bold text-[#26332D]">{repo.name}</h5>
                  <span className="shrink-0 font-mono text-[0.82rem] text-[#54635A]">
                    {formatRelativeTime(repo.pushedAt)}
                  </span>
                </div>
                <p className="mt-1.5 line-clamp-2 text-[0.9rem] leading-relaxed text-[#54635A]">
                  {repo.description || `Open-source ${repo.language} engineering repository.`}
                </p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {repo.language && (
                    <span className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-2.5 py-0.5 font-mono text-[0.82rem] font-semibold text-[#244B3C]">
                      {repo.language}
                    </span>
                  )}
                  {repo.topics.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#244B3C]/12 bg-[#F6F4EC] px-2.5 py-0.5 font-mono text-[0.82rem] text-[#54635A]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#244B3C]/10 pt-3 text-[0.9rem] font-semibold">
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#26332D] hover:text-[#244B3C]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#9E5532] hover:underline"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA]">
          <table className="w-full text-left text-[0.9rem]">
            <thead className="border-b border-[#244B3C]/12 bg-[#EFEDE2] text-[0.82rem] font-bold uppercase tracking-wider text-[#244B3C]">
              <tr>
                <th className="px-4 py-3">Repository</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Language</th>
                <th className="px-4 py-3">Updated</th>
                <th className="px-4 py-3 text-right">Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#244B3C]/10">
              {filtered.map((repo) => (
                <tr key={repo.name} className="hover:bg-[#F6F4EC]">
                  <td className="px-4 py-3 font-bold text-[#26332D]">{repo.name}</td>
                  <td className="max-w-md px-4 py-3 text-[#54635A]">
                    {repo.description || `Open-source ${repo.language} repository`}
                  </td>
                  <td className="px-4 py-3 font-mono text-[#244B3C]">{repo.language}</td>
                  <td className="px-4 py-3 font-mono text-[#54635A]">
                    {formatRelativeTime(repo.pushedAt)}
                  </td>
                  <td className="space-x-3 whitespace-nowrap px-4 py-3 text-right font-semibold">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#26332D] hover:text-[#244B3C]"
                    >
                      GitHub
                    </a>
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#9E5532] hover:underline"
                      >
                        Live
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
