import type { GitHubRepoSummary } from '../services/githubService';

/**
 * Code-drawn inline SVG technical architecture diagram
 * built directly from a repository's language and deployment target.
 */
export function RepoArchitectureSvg({ repo }: { repo: GitHubRepoSummary }) {
  const lang = (repo.language || 'Code').toUpperCase();
  const isBackendOrDb =
    /java|python|php|c\+\+/i.test(repo.language) ||
    /backend|api|db|log|postgres|mysql|mongo/i.test(`${repo.name} ${repo.description}`);
  const hasLiveSite = Boolean(repo.homepage);

  const node1 = /python|java|php|c\+\+/i.test(repo.language) ? 'CLIENT / CLI' : 'UI / CLIENT';
  const node2 = isBackendOrDb ? `${lang} SERVICE` : `${lang} APP`;
  const node3 = hasLiveSite ? 'LIVE DEPLOY' : 'REPO SOURCE';
  const safeId = repo.name.replace(/[^a-z0-9]/gi, '');

  return (
    <div
      className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 p-3"
      role="img"
      aria-label={`Architecture diagram for ${repo.name}: ${node1} to ${node2} to ${node3}`}
    >
      <div className="flex items-center justify-between font-mono text-[9.5px] text-[#54635A]">
        <span className="rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-2 py-0.5 font-semibold text-[#244B3C]">
          Architecture Diagram
        </span>
        <span className="truncate pl-2">{repo.language}</span>
      </div>

      <svg viewBox="0 0 320 64" className="h-16 w-full" aria-hidden="true">
        <defs>
          <marker
            id={`arr-${safeId}`}
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 z" fill="#244B3C" />
          </marker>
        </defs>

        <rect
          x="6"
          y="14"
          width="84"
          height="36"
          rx="8"
          fill="#FFFEFA"
          stroke="rgba(36,75,60,0.22)"
        />
        <text
          x="48"
          y="35"
          textAnchor="middle"
          fill="#3D4E45"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {node1}
        </text>

        <line
          x1="90"
          y1="32"
          x2="113"
          y2="32"
          stroke="#244B3C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          markerEnd={`url(#arr-${safeId})`}
        />

        <rect x="116" y="10" width="90" height="44" rx="9" fill="#244B3C" />
        <text
          x="161"
          y="30"
          textAnchor="middle"
          fill="#F6F4EC"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
        >
          {node2.slice(0, 12)}
        </text>
        <text
          x="161"
          y="43"
          textAnchor="middle"
          fill="#DDE8D9"
          fontSize="7.5"
          fontFamily="JetBrains Mono, monospace"
        >
          {repo.name.slice(0, 14)}
        </text>

        <line
          x1="206"
          y1="32"
          x2="229"
          y2="32"
          stroke="#244B3C"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          strokeDasharray="3 2"
          markerEnd={`url(#arr-${safeId})`}
        />

        <rect
          x="232"
          y="14"
          width="82"
          height="36"
          rx="8"
          fill={hasLiveSite ? '#DDE8D9' : '#FFFEFA'}
          stroke={hasLiveSite ? '#244B3C' : 'rgba(36,75,60,0.22)'}
        />
        <text
          x="273"
          y="35"
          textAnchor="middle"
          fill="#244B3C"
          fontSize="8.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          {node3}
        </text>
      </svg>

      <div className="truncate font-mono text-[9.5px] text-[#54635A]">
        github.com/{repo.fullName}
      </div>
    </div>
  );
}
