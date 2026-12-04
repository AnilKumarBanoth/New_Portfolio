import { Award, Database, FolderGit2, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS } from '../data/profile';
import { GITHUB_FALLBACK_REPOS } from '../data/githubCatalog';

export function QuickSnapshotStrip({ repoCount }: { repoCount?: number }) {
  const count = repoCount && repoCount > 0 ? repoCount : GITHUB_FALLBACK_REPOS.length;

  const stats = [
    {
      label: 'Education',
      value: 'B.Tech CSE · 2026',
      detail: 'Lovely Professional University (May 2026)',
      icon: GraduationCap,
    },
    {
      label: 'DBA Internship',
      value: 'Jun – Aug 2026',
      detail: 'Vision Waves Technologies · 5 Environments',
      icon: Database,
    },
    {
      label: 'Public Code',
      value: `${count} Repositories`,
      detail: 'Java · TypeScript · React · SQL · Python',
      icon: FolderGit2,
    },
    {
      label: 'Credentials',
      value: `${CERTIFICATIONS.length} Listed`,
      detail: 'UI/UX Fellowship · NPTEL · Cloud',
      icon: Award,
    },
  ];

  return (
    <section
      aria-label="Career overview"
      className="border-b border-[#244B3C]/10 bg-[#F6F4EC]/55 backdrop-blur-sm"
    >
      <div className="mx-auto grid max-w-7xl gap-3 px-4 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-start gap-3 rounded-2xl border border-[#244B3C]/10 bg-[#FFFEFA]/85 p-3.5 shadow-[0_4px_14px_-6px_rgba(36,75,60,0.08)]"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DDE8D9] text-[#244B3C]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#54635A]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-sm font-bold text-[#26332D]">{stat.value}</div>
                <div className="mt-0.5 truncate text-xs text-[#54635A]" title={stat.detail}>
                  {stat.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
