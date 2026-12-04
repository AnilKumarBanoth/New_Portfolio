import { PERSON } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { GITHUB_FALLBACK_REPOS } from '../data/githubCatalog';

export const GITHUB_CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes (900,000 ms)
const CACHE_PREFIX = 'portfolio:gh:v2:';
const RATE_LIMIT_BLOCK_KEY = `${CACHE_PREFIX}blocked-until`;

export type TelemetrySource = 'live' | 'cache' | 'fallback';

export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  htmlUrl: string;
  homepage: string | null;
  description: string;
  language: string;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  openIssuesCount: number;
  sizeKb: number;
  pushedAt: string;
  updatedAt: string;
  fork: boolean;
}

export interface GitHubCommitSummary {
  sha: string;
  shortSha: string;
  message: string;
  authorName: string;
  committedAt: string;
  htmlUrl: string;
}

export interface GitHubLanguageSlice {
  name: string;
  bytes: number;
  percentage: number;
}

export interface GitHubRateLimitInfo {
  remaining: number | null;
  limit: number | null;
  resetAtIso: string | null;
  source: TelemetrySource;
  cacheTtlRemainingSec: number;
  cachedAtIso: string;
}

export interface GitHubTelemetryEnvelope<T> {
  data: T;
  cachedAt: number;
  source: TelemetrySource;
  statusLabel: 'Live Sync' | 'Verified Snapshot';
  rateLimit: GitHubRateLimitInfo;
}

interface StoredCachePayload<T> {
  cachedAt: number;
  data: T;
  rateLimit: Omit<GitHubRateLimitInfo, 'source' | 'cacheTtlRemainingSec'>;
}

const memoryCache = new Map<string, string>();
const inFlightRequests = new Map<string, Promise<unknown>>();
let latestRateLimit: Omit<GitHubRateLimitInfo, 'source' | 'cacheTtlRemainingSec'> = {
  remaining: null,
  limit: 60,
  resetAtIso: null,
  cachedAtIso: new Date().toISOString(),
};

function readStorage(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const val = window.localStorage.getItem(key);
      if (val !== null) return val;
    }
  } catch {
    // localStorage denied; fallback to sessionStorage / in-memory map
  }
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const val = window.sessionStorage.getItem(key);
      if (val !== null) return val;
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
  return memoryCache.get(key) ?? null;
}

function writeStorage(key: string, value: string): void {
  memoryCache.set(key, value);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
      return;
    }
  } catch {
    // Fallback cleanly to sessionStorage
  }
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
    }
  } catch {
    // In-memory cache already updated
  }
}

function getPublicApiHeaders(): Record<string, string> {
  return {
    Accept: 'application/vnd.github+json',
  };
}

function extractRateLimitFromHeaders(
  headers: Headers,
): Omit<GitHubRateLimitInfo, 'source' | 'cacheTtlRemainingSec'> {
  const remRaw = headers.get('x-ratelimit-remaining');
  const limitRaw = headers.get('x-ratelimit-limit');
  const resetRaw = headers.get('x-ratelimit-reset');

  const remaining = remRaw !== null ? Number(remRaw) : latestRateLimit.remaining;
  const limit = limitRaw !== null ? Number(limitRaw) : latestRateLimit.limit;
  const resetEpochSec = resetRaw !== null ? Number(resetRaw) : NaN;
  const resetAtIso = Number.isFinite(resetEpochSec)
    ? new Date(resetEpochSec * 1000).toISOString()
    : latestRateLimit.resetAtIso;

  latestRateLimit = {
    remaining: Number.isFinite(remaining as number) ? remaining : null,
    limit: Number.isFinite(limit as number) ? limit : null,
    resetAtIso,
    cachedAtIso: new Date().toISOString(),
  };

  if (remaining === 0 && Number.isFinite(resetEpochSec)) {
    writeStorage(RATE_LIMIT_BLOCK_KEY, String(resetEpochSec * 1000));
  }

  return latestRateLimit;
}

function isRateLimitBlocked(): boolean {
  const raw = readStorage(RATE_LIMIT_BLOCK_KEY);
  if (!raw) return false;
  const blockedUntil = Number(raw);
  return Number.isFinite(blockedUntil) && Date.now() < blockedUntil;
}

function getCachedEntry<T>(cacheKey: string, allowStale = false): GitHubTelemetryEnvelope<T> | null {
  const raw = readStorage(cacheKey);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as StoredCachePayload<T>;
    const ageMs = Date.now() - parsed.cachedAt;
    const isFresh = ageMs < GITHUB_CACHE_TTL_MS;
    if (!isFresh && !allowStale) return null;

    const ttlRem = Math.max(0, Math.round((GITHUB_CACHE_TTL_MS - ageMs) / 1000));
    return {
      data: parsed.data,
      cachedAt: parsed.cachedAt,
      source: isFresh ? 'cache' : 'fallback',
      statusLabel: isFresh ? 'Live Sync' : 'Verified Snapshot',
      rateLimit: {
        ...parsed.rateLimit,
        source: isFresh ? 'cache' : 'fallback',
        cacheTtlRemainingSec: ttlRem,
      },
    };
  } catch {
    return null;
  }
}

function saveCacheEntry<T>(
  cacheKey: string,
  data: T,
  rateLimit: Omit<GitHubRateLimitInfo, 'source' | 'cacheTtlRemainingSec'>,
): GitHubTelemetryEnvelope<T> {
  const cachedAt = Date.now();
  const payload: StoredCachePayload<T> = { cachedAt, data, rateLimit };
  writeStorage(cacheKey, JSON.stringify(payload));
  return {
    data,
    cachedAt,
    source: 'live',
    statusLabel: 'Live Sync',
    rateLimit: {
      ...rateLimit,
      source: 'live',
      cacheTtlRemainingSec: Math.round(GITHUB_CACHE_TTL_MS / 1000),
    },
  };
}

function buildFallbackRepos(): GitHubRepoSummary[] {
  return GITHUB_FALLBACK_REPOS;
}

function makeFallbackEnvelope<T>(data: T): GitHubTelemetryEnvelope<T> {
  return {
    data,
    cachedAt: Date.now(),
    source: 'fallback',
    statusLabel: 'Verified Snapshot',
    rateLimit: {
      ...latestRateLimit,
      source: 'fallback',
      cacheTtlRemainingSec: 0,
    },
  };
}

async function deduplicatedFetch<T>(
  cacheKey: string,
  fetcher: () => Promise<GitHubTelemetryEnvelope<T>>,
): Promise<GitHubTelemetryEnvelope<T>> {
  const existing = inFlightRequests.get(cacheKey);
  if (existing) {
    return existing as Promise<GitHubTelemetryEnvelope<T>>;
  }
  const promise = fetcher().finally(() => {
    inFlightRequests.delete(cacheKey);
  });
  inFlightRequests.set(cacheKey, promise);
  return promise;
}

export async function fetchUserRepos(
  username = PERSON.githubHandle,
): Promise<GitHubTelemetryEnvelope<GitHubRepoSummary[]>> {
  const cacheKey = `${CACHE_PREFIX}repos:${username.toLowerCase()}`;
  const fresh = getCachedEntry<GitHubRepoSummary[]>(cacheKey, false);
  if (fresh) return fresh;

  const fallback = () =>
    getCachedEntry<GitHubRepoSummary[]>(cacheKey, true) ??
    makeFallbackEnvelope(buildFallbackRepos());

  if (isRateLimitBlocked()) {
    return fallback();
  }

  return deduplicatedFetch(cacheKey, async () => {
    try {
      const response = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=100`,
        { headers: getPublicApiHeaders() },
      );
      const rateLimit = extractRateLimitFromHeaders(response.headers);

      if (response.status === 403 || response.status === 429 || !response.ok) {
        if (response.status === 403 || response.status === 429) {
          writeStorage(RATE_LIMIT_BLOCK_KEY, String(Date.now() + GITHUB_CACHE_TTL_MS));
        }
        return fallback();
      }

      const raw = (await response.json()) as Array<Record<string, unknown>>;
      const featuredSlugs = new Set(
        PROJECTS.map((p) => (p.repoSlug ?? p.githubRepo)?.toLowerCase()).filter(Boolean),
      );

      const repos: GitHubRepoSummary[] = raw
        .filter((r) => !r.fork || featuredSlugs.has(String(r.name ?? '').toLowerCase()))
        .map((r) => {
          const hp = String(r.homepage ?? '').trim();
          return {
            name: String(r.name ?? ''),
            fullName: String(r.full_name ?? `${username}/${String(r.name ?? '')}`),
            htmlUrl: String(r.html_url ?? `https://github.com/${username}/${String(r.name ?? '')}`),
            homepage: hp.startsWith('http://') || hp.startsWith('https://') ? hp : null,
            description: String(r.description ?? ''),
            language: String(r.language ?? 'Code'),
            topics: Array.isArray(r.topics) ? r.topics.map((t) => String(t)) : [],
            stargazersCount: Number(r.stargazers_count ?? 0),
            forksCount: Number(r.forks_count ?? 0),
            openIssuesCount: Number(r.open_issues_count ?? 0),
            sizeKb: Number(r.size ?? 0),
            pushedAt: String(r.pushed_at ?? r.updated_at ?? ''),
            updatedAt: String(r.updated_at ?? ''),
            fork: Boolean(r.fork),
          };
        })
        .sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

      return saveCacheEntry(cacheKey, repos, rateLimit);
    } catch {
      return fallback();
    }
  });
}

export async function fetchRepoCommits(
  repo: string,
  perPage = 5,
  username = PERSON.githubHandle,
): Promise<GitHubTelemetryEnvelope<GitHubCommitSummary[]>> {
  const cleanRepo = repo.trim();
  const cacheKey = `${CACHE_PREFIX}commits:${username.toLowerCase()}:${cleanRepo.toLowerCase()}:${perPage}`;
  const fresh = getCachedEntry<GitHubCommitSummary[]>(cacheKey, false);
  if (fresh) return fresh;

  const matchedProject = PROJECTS.find(
    (p) => (p.repoSlug ?? p.githubRepo)?.toLowerCase() === cleanRepo.toLowerCase(),
  );
  const staticCommits: GitHubCommitSummary[] = matchedProject
    ? [
        {
          sha: 'verified-head',
          shortSha: 'verified',
          message: `${matchedProject.title} — ${matchedProject.originNote}`,
          authorName: PERSON.name,
          committedAt: `${matchedProject.year}-11-01T00:00:00Z`,
          htmlUrl: matchedProject.githubUrl ?? PERSON.links.github,
        },
      ]
    : [];

  const fallback = () =>
    getCachedEntry<GitHubCommitSummary[]>(cacheKey, true) ?? makeFallbackEnvelope(staticCommits);

  if (!cleanRepo || isRateLimitBlocked()) {
    return fallback();
  }

  return deduplicatedFetch(cacheKey, async () => {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(cleanRepo)}/commits?per_page=${perPage}`,
        { headers: getPublicApiHeaders() },
      );
      const rateLimit = extractRateLimitFromHeaders(response.headers);

      if (response.status === 403 || response.status === 429 || !response.ok) {
        if (response.status === 403 || response.status === 429) {
          writeStorage(RATE_LIMIT_BLOCK_KEY, String(Date.now() + GITHUB_CACHE_TTL_MS));
        }
        return fallback();
      }

      const raw = (await response.json()) as Array<{
        sha?: string;
        html_url?: string;
        commit?: {
          message?: string;
          author?: { name?: string; date?: string };
        };
      }>;

      const commits: GitHubCommitSummary[] = raw.map((item) => {
        const sha = String(item.sha ?? '');
        const firstLine = String(item.commit?.message ?? 'Commit update').split('\n')[0].trim();
        return {
          sha,
          shortSha: sha.slice(0, 7) || 'head',
          message: firstLine,
          authorName: String(item.commit?.author?.name ?? PERSON.name),
          committedAt: String(item.commit?.author?.date ?? ''),
          htmlUrl: String(
            item.html_url ?? `https://github.com/${username}/${cleanRepo}/commit/${sha}`,
          ),
        };
      });

      return saveCacheEntry(cacheKey, commits, rateLimit);
    } catch {
      return fallback();
    }
  });
}

export async function fetchRepoLanguages(
  repo: string,
  username = PERSON.githubHandle,
): Promise<GitHubTelemetryEnvelope<GitHubLanguageSlice[]>> {
  const cleanRepo = repo.trim();
  const cacheKey = `${CACHE_PREFIX}langs:${username.toLowerCase()}:${cleanRepo.toLowerCase()}`;
  const fresh = getCachedEntry<GitHubLanguageSlice[]>(cacheKey, false);
  if (fresh) return fresh;

  const matchedProject = PROJECTS.find(
    (p) => (p.repoSlug ?? p.githubRepo)?.toLowerCase() === cleanRepo.toLowerCase(),
  );
  const staticLangs: GitHubLanguageSlice[] = matchedProject
    ? [
        {
          name: matchedProject.technologies[0] ?? 'TypeScript',
          bytes: 100,
          percentage: 100,
        },
      ]
    : [];

  const fallback = () =>
    getCachedEntry<GitHubLanguageSlice[]>(cacheKey, true) ?? makeFallbackEnvelope(staticLangs);

  if (!cleanRepo || isRateLimitBlocked()) {
    return fallback();
  }

  return deduplicatedFetch(cacheKey, async () => {
    try {
      const response = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(cleanRepo)}/languages`,
        { headers: getPublicApiHeaders() },
      );
      const rateLimit = extractRateLimitFromHeaders(response.headers);

      if (response.status === 403 || response.status === 429 || !response.ok) {
        if (response.status === 403 || response.status === 429) {
          writeStorage(RATE_LIMIT_BLOCK_KEY, String(Date.now() + GITHUB_CACHE_TTL_MS));
        }
        return fallback();
      }

      const raw = (await response.json()) as Record<string, number>;
      const entries = Object.entries(raw).filter(([, bytes]) => typeof bytes === 'number' && bytes > 0);
      const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);

      const slices: GitHubLanguageSlice[] =
        totalBytes > 0
          ? entries
              .sort((a, b) => b[1] - a[1])
              .map(([name, bytes]) => ({
                name,
                bytes,
                percentage: Math.round((bytes / totalBytes) * 1000) / 10,
              }))
          : staticLangs;

      return saveCacheEntry(cacheKey, slices, rateLimit);
    } catch {
      return fallback();
    }
  });
}

export async function fetchGitHubRateLimit(
  username = PERSON.githubHandle,
): Promise<GitHubRateLimitInfo> {
  const repoCacheKey = `${CACHE_PREFIX}repos:${username.toLowerCase()}`;
  const cached = getCachedEntry<GitHubRepoSummary[]>(repoCacheKey, false);

  try {
    if (!isRateLimitBlocked()) {
      const response = await fetch('https://api.github.com/rate_limit', {
        headers: getPublicApiHeaders(),
      });
      if (response.ok) {
        const payload = (await response.json()) as {
          rate?: { remaining?: number; limit?: number; reset?: number };
        };
        const remaining = payload.rate?.remaining ?? latestRateLimit.remaining;
        const limit = payload.rate?.limit ?? latestRateLimit.limit;
        const resetSec = payload.rate?.reset;
        const resetAtIso = resetSec ? new Date(resetSec * 1000).toISOString() : null;
        latestRateLimit = {
          remaining: remaining ?? null,
          limit: limit ?? null,
          resetAtIso,
          cachedAtIso: new Date().toISOString(),
        };
        return {
          ...latestRateLimit,
          source: 'live',
          cacheTtlRemainingSec: cached?.rateLimit.cacheTtlRemainingSec ?? 0,
        };
      }
    }
  } catch {
    // Fall back gracefully to cached header metadata
  }

  return (
    cached?.rateLimit ?? {
      ...latestRateLimit,
      source: isRateLimitBlocked() ? 'fallback' : 'cache',
      cacheTtlRemainingSec: 0,
    }
  );
}

export function formatRelativeTime(isoDate: string): string {
  const time = new Date(isoDate).getTime();
  if (!Number.isFinite(time)) return 'verified';
  const diffMs = Date.now() - time;
  if (diffMs < 0) return 'recently';
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return mins <= 1 ? 'just now' : `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}
