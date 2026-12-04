import initSqlJs, { type Database } from 'sql.js';
import { CERTIFICATIONS, EXPERIENCE, HIRING_LOGISTICS, PERSON, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';
import {
  fetchGitHubRateLimit,
  fetchRepoCommits,
  fetchUserRepos,
  formatRelativeTime,
} from '../services/githubService';

let dbPromise: Promise<Database> | null = null;

function esc(value: string | number | boolean): string {
  if (typeof value === 'number') return String(value);
  if (typeof value === 'boolean') return value ? '1' : '0';
  return `'${String(value).replace(/'/g, "''")}'`;
}

export async function getPortfolioDatabase(): Promise<Database> {
  if (dbPromise) return dbPromise;

  dbPromise = (async () => {
    const SQL = await initSqlJs({
      locateFile: () => '/wasm/sql-wasm.wasm',
    });

    const db = new SQL.Database();

    db.run(`
      CREATE TABLE projects (
        id INTEGER PRIMARY KEY,
        slug TEXT NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        year TEXT NOT NULL,
        primary_stack TEXT NOT NULL,
        github_url TEXT,
        featured INTEGER NOT NULL
      );

      CREATE TABLE skills (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        experience_level TEXT NOT NULL,
        role_track TEXT NOT NULL
      );

      CREATE TABLE experience (
        id INTEGER PRIMARY KEY,
        company TEXT NOT NULL,
        role TEXT NOT NULL,
        period TEXT NOT NULL,
        environments TEXT NOT NULL,
        focus_area TEXT NOT NULL
      );

      CREATE TABLE certifications (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        issuer TEXT NOT NULL,
        date_or_scope TEXT NOT NULL,
        category TEXT NOT NULL
      );

      CREATE TABLE db_ops_checks (
        id INTEGER PRIMARY KEY,
        environment TEXT NOT NULL,
        engine TEXT NOT NULL,
        check_type TEXT NOT NULL,
        status TEXT NOT NULL,
        latency_ms INTEGER NOT NULL,
        notes TEXT NOT NULL
      );
    `);

    PROJECTS.forEach((p, idx) => {
      db.run(
        `INSERT INTO projects VALUES (${idx + 1}, ${esc(p.slug)}, ${esc(p.title)}, ${esc(p.category)}, ${esc(p.year)}, ${esc(p.technologies.slice(0, 5).join(', '))}, ${esc(p.githubUrl ?? '')}, ${p.featured ? 1 : 0});`,
      );
    });

    let skillId = 1;
    for (const grp of SKILL_GROUPS) {
      for (const item of grp.items) {
        db.run(
          `INSERT INTO skills VALUES (${skillId++}, ${esc(item.name)}, ${esc(grp.title)}, ${esc(item.level)}, ${esc(grp.roleRelevance.join(' | '))});`,
        );
      }
    }

    let expId = 1;
    for (const exp of EXPERIENCE) {
      for (const pillar of exp.pillars) {
        db.run(
          `INSERT INTO experience VALUES (${expId++}, ${esc(exp.company)}, ${esc(exp.role)}, ${esc(exp.period)}, ${esc(exp.environments.join(', '))}, ${esc(pillar.title)});`,
        );
      }
    }

    CERTIFICATIONS.forEach((c, idx) => {
      db.run(
        `INSERT INTO certifications VALUES (${idx + 1}, ${esc(c.title)}, ${esc(c.issuer)}, ${esc(c.dateOrScope)}, ${esc(c.category)});`,
      );
    });

    const opsChecks: [number, string, string, string, string, number, string][] = [
      [1, 'Production', 'MySQL 8.0 InnoDB Cluster', 'GTID & Group Replication Quorum', 'HEALTHY', 12, 'Verified primary/secondary ONLINE state and GTID consistency (synthetic sample).'],
      [2, 'SIT', 'MySQL Shell / mysqldump', 'Backup Restore Verification', 'PASSED', 42, 'Restored snapshot into isolated validation schema and checked row counts.'],
      [3, 'QA', 'MySQL Slow Query Log', 'Index & Execution Plan Check', 'TUNED', 18, 'Identified full-scan query pattern; validated composite index selectivity.'],
      [4, 'Demo', 'ClickHouse', 'Partition & Service Check', 'HEALTHY', 9, 'Verified table readiness and read connectivity.'],
      [5, 'Production', 'PostgreSQL + K8s', 'Post-Deployment Smoke Validation', 'PASSED', 15, 'Validated schema migrations and service readiness after Jenkins rollout.'],
    ];
    for (const row of opsChecks) {
      db.run(
        `INSERT INTO db_ops_checks VALUES (${row[0]}, ${esc(row[1])}, ${esc(row[2])}, ${esc(row[3])}, ${esc(row[4])}, ${row[5]}, ${esc(row[6])});`,
      );
    }

    return db;
  })();

  return dbPromise;
}

export interface SqlExecutionOutcome {
  ok: boolean;
  columns?: string[];
  rows?: (string | number | null)[][];
  message?: string;
  elapsedMs: number;
  resolvedSql?: string;
}

const BLOCKED_KEYWORDS =
  /\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|REPLACE|TRUNCATE|ATTACH|DETACH|VACUUM|REINDEX|GRANT|REVOKE)\b/i;

function parseIpv4Octets(host: string): [number, number, number, number] | null {
  const clean = host.trim().toLowerCase();
  // Dotted-quad decimal / octal / hex or shortened IPv4 forms
  if (/^(\d+|0x[0-9a-f]+)$/i.test(clean)) {
    const num = clean.startsWith('0x') ? parseInt(clean, 16) : Number(clean);
    if (!Number.isFinite(num) || num < 0 || num > 0xffffffff) return null;
    return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255];
  }
  const parts = clean.split('.');
  if (parts.length < 2 || parts.length > 4) return null;
  if (!parts.every((p) => /^(\d+|0x[0-9a-f]+)$/i.test(p))) return null;
  const nums = parts.map((p) => (p.startsWith('0x') ? parseInt(p, 16) : Number(p)));
  if (nums.some((n) => !Number.isFinite(n) || n < 0 || n > 255)) return null;
  if (nums.length === 2) return [nums[0], 0, 0, nums[1]];
  if (nums.length === 3) return [nums[0], nums[1], 0, nums[2]];
  return [nums[0], nums[1], nums[2], nums[3]];
}

function classifySsrfTarget(rawInput: string): {
  allowed: boolean;
  code: string;
  normalized: string;
  detail: string;
} {
  const raw = rawInput.trim();
  const withScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(raw) ? raw : `http://${raw}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return {
      allowed: false,
      code: 'BLOCK_MALFORMED_URI',
      normalized: raw,
      detail: 'Strict URL parser rejected malformed target before DNS lookup or socket dial.',
    };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return {
      allowed: false,
      code: 'BLOCK_DISALLOWED_SCHEME',
      normalized: parsed.href,
      detail: `Scheme "${parsed.protocol}" denied. Synthetic probes only permit http: or https:.`,
    };
  }

  const host = parsed.hostname.replace(/^\[|\]$/g, '').toLowerCase();
  if (!host) {
    return {
      allowed: false,
      code: 'BLOCK_EMPTY_HOST',
      normalized: parsed.href,
      detail: 'Hostname cannot be empty.',
    };
  }

  if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) {
    return {
      allowed: false,
      code: 'BLOCK_INTERNAL_DNS',
      normalized: parsed.href,
      detail: `Reserved internal DNS hostname "${host}" blocked by StrataPulse SSRF guard.`,
    };
  }

  if (
    host === '::1' ||
    host === '::' ||
    host.startsWith('fe80:') ||
    host.startsWith('fc') ||
    host.startsWith('fd')
  ) {
    return {
      allowed: false,
      code: 'BLOCK_IPV6_RESERVED',
      normalized: parsed.href,
      detail: `Reserved IPv6 loopback/link-local/ULA address "${host}" blocked.`,
    };
  }

  const octets = parseIpv4Octets(host);
  if (octets) {
    const [a, b] = octets;
    const dotted = octets.join('.');
    if (a === 127 || a === 0) {
      return {
        allowed: false,
        code: 'BLOCK_LOOPBACK_CIDR',
        normalized: `${parsed.protocol}//${dotted}${parsed.port ? `:${parsed.port}` : ''}${parsed.pathname}`,
        detail: `Loopback / zero-network IP "${dotted}" matches 127.0.0.0/8 or 0.0.0.0/8.`,
      };
    }
    if (a === 169 && b === 254) {
      return {
        allowed: false,
        code: 'BLOCK_CLOUD_METADATA_IMDS',
        normalized: `${parsed.protocol}//${dotted}${parsed.port ? `:${parsed.port}` : ''}${parsed.pathname}`,
        detail: `Link-local / AWS-Azure-GCP metadata IP "${dotted}" (169.254.0.0/16) blocked.`,
      };
    }
    if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) {
      return {
        allowed: false,
        code: 'BLOCK_RFC1918_PRIVATE',
        normalized: `${parsed.protocol}//${dotted}${parsed.port ? `:${parsed.port}` : ''}${parsed.pathname}`,
        detail: `Private RFC1918 subnet IP "${dotted}" blocked to protect internal VPC targets.`,
      };
    }
    if (a === 100 && b >= 64 && b <= 127) {
      return {
        allowed: false,
        code: 'BLOCK_CGNAT_RANGE',
        normalized: `${parsed.protocol}//${dotted}`,
        detail: `Shared CGNAT subnet "${dotted}" (100.64.0.0/10) blocked.`,
      };
    }
  }

  return {
    allowed: true,
    code: 'ALLOW_PUBLIC_PROBE',
    normalized: parsed.href,
    detail: `Public origin "${host}" cleared scheme + CIDR checks (runtime enforces DNS A/AAAA pre-check & safe redirects).`,
  };
}

export async function executeTerminalCommand(rawInput: string): Promise<SqlExecutionOutcome> {
  const start = performance.now();
  const trimmed = rawInput.trim();
  const normalized = trimmed.replace(/;+$/, '').trim();
  const lower = normalized.toLowerCase();

  if (!trimmed) {
    return { ok: true, message: '', elapsedMs: 0 };
  }

  if (lower === 'help' || lower === '?') {
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: [
        'AVAILABLE COMMANDS:',
        '  help               Show this command reference',
        '  show tables        List all tables in the local SQLite database',
        '  projects           Query verified portfolio projects',
        '  skills             Query categorized technical skills',
        '  experience         Query Vision Waves Technologies trainee workstreams',
        '  certifications     Query verified certifications',
        '  contact            Query verified contact & profile links',
        '  clear              Clear terminal output',
        '',
        'SECURITY, GITHUB & BENCHMARK COMMANDS:',
        '  whoami --verify      Inspect candidate verification fingerprint & hiring readiness',
        '  ssrf-test <url>      Test StrataPulse SSRF CIDR/scheme guard (e.g. ssrf-test http://169.254.169.254)',
        '  explain-bench        Execute live 50,000-row unindexed vs. composite-indexed SQLite benchmark',
        '  gh repos             List live public GitHub repositories sorted by last push',
        '  gh commits <repo>    Fetch latest 5 commits (SHA, date, message) from GitHub API',
        '  gh status            Inspect GitHub API rate-limit remaining (X-RateLimit) & cache TTL',
        '  gh ratelimit         Alias for gh status',
        '  security.txt         Display RFC 9116 disclosure policy & client-side security posture',
        '',
        'REAL SQLITE EXECUTION (Read-Only Sandbox):',
        '  SELECT * FROM projects;',
        '  SELECT * FROM skills;',
        '  SELECT environment, engine, status, latency_ms FROM db_ops_checks ORDER BY latency_ms ASC;',
      ].join('\n'),
    };
  }

  if (lower === 'whoami' || lower === 'whoami --verify') {
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: [
        'IDENTITY_VERIFICATION [ANIL.BANOTH]',
        `  Candidate:    ${PERSON.name} (B.Tech CSE, Lovely Professional University · May 2026)`,
        `  Experience:   Software Trainee — Vision Waves Technologies (Jun–Aug 2026)`,
        `  Availability: ${HIRING_LOGISTICS.availabilityStatus}`,
        `  Tracks:       ${HIRING_LOGISTICS.targetTracks}`,
        `  Location:     ${HIRING_LOGISTICS.locations}`,
        `  Canonical:    ${PERSON.siteUrl}`,
        `  GitHub:       ${PERSON.links.github}`,
        `  LinkedIn:     ${PERSON.links.linkedin}`,
        '  Sandbox:      WASM Read-Only SQLite · Zero Tracker Scripts · Strict SSRF Simulation',
      ].join('\n'),
    };
  }

  if (lower === 'security.txt' || lower === 'cat security.txt') {
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: [
        '# RFC 9116 /.well-known/security.txt',
        `Contact: mailto:${PERSON.email}`,
        `Contact: ${PERSON.links.linkedin}`,
        `Canonical: ${PERSON.siteUrl}/.well-known/security.txt`,
        'Preferred-Languages: en',
        'Expires: 2027-12-31T23:59:59.000Z',
        `Policy: ${PERSON.siteUrl}/?role=security#notes`,
      ].join('\n'),
    };
  }

  if (lower === 'explain-bench') {
    const bench = await runLiveQueryBenchmark(50000);
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      columns: ['Phase', 'Query Plan Step', 'Time (ms)', 'Rows', 'Speedup'],
      rows: [
        [
          'Query A (Unindexed)',
          bench.unindexed.planSteps.join(' | '),
          bench.unindexed.elapsedMs,
          bench.unindexed.matchedRows,
          '1.0x baseline',
        ],
        [
          'Query B (Composite Index)',
          bench.indexed.planSteps.join(' | '),
          bench.indexed.elapsedMs,
          bench.indexed.matchedRows,
          `${bench.speedupFactor}x faster`,
        ],
      ],
      resolvedSql: `${bench.indexSql} -- (${bench.rowCount.toLocaleString()} synthetic telemetry rows seeded in ${bench.seedMs}ms)`,
    };
  }

  if (lower === 'gh repos') {
    const env = await fetchUserRepos();
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      columns: ['Repository', 'Language', 'Stars', 'Forks', 'Size (KB)', 'Last Push', 'Source'],
      rows: env.data.map((r) => [
        r.name,
        r.language,
        r.stargazersCount,
        r.forksCount,
        r.sizeKb,
        formatRelativeTime(r.pushedAt),
        env.source,
      ]),
      resolvedSql: `GET https://api.github.com/users/${PERSON.githubHandle}/repos?sort=pushed&per_page=100`,
    };
  }

  if (lower === 'gh status' || lower === 'gh ratelimit' || lower === 'gh rate-limit') {
    const rl = await fetchGitHubRateLimit();
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: [
        `[GITHUB TELEMETRY STATUS & RATE LIMIT — @${PERSON.githubHandle}]`,
        `  Remaining / Limit:  ${rl.remaining ?? 'N/A'} / ${rl.limit ?? 60}`,
        `  Reset Timestamp:    ${rl.resetAtIso ?? 'Hourly rolling window'}`,
        `  Active Mode:        ${rl.source === 'fallback' ? 'Verified Snapshot (Fallback)' : 'Live Sync'}`,
        `  15m Cache TTL Left: ${rl.cacheTtlRemainingSec}s (cachedAt: ${rl.cachedAtIso})`,
        '  Fallback Policy:    403/429 & offline states serve cached or curated data cleanly.',
      ].join('\n'),
    };
  }

  if (lower === 'gh commits' || lower.startsWith('gh commits ')) {
    const arg = normalized.slice('gh commits'.length).trim();
    if (!arg) {
      return {
        ok: true,
        elapsedMs: Math.round((performance.now() - start) * 10) / 10,
        message: [
          'Usage: gh commits <repo-name>',
          'Verified Project Repos:',
          '  gh commits stratapulse',
          '  gh commits jalaganga-borewells-management',
          '  gh commits hr-management-system',
          '  gh commits task-management-app',
        ].join('\n'),
      };
    }

    const matchedProject = PROJECTS.find(
      (p) =>
        p.githubRepo?.toLowerCase() === arg.toLowerCase() ||
        p.githubRepo?.toLowerCase().includes(arg.toLowerCase()) ||
        p.slug.toLowerCase().includes(arg.toLowerCase()),
    );
    const targetRepo = matchedProject?.githubRepo ?? arg;
    const env = await fetchRepoCommits(targetRepo, 5);
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      columns: ['SHA', 'Date', 'Author', 'Commit Message'],
      rows: env.data.map((c) => [
        c.shortSha,
        formatRelativeTime(c.committedAt),
        c.authorName,
        c.message,
      ]),
      resolvedSql: `GET https://api.github.com/repos/${PERSON.githubHandle}/${targetRepo}/commits?per_page=5 [${env.source}]`,
    };
  }

  if (lower === 'ssrf-test' || lower.startsWith('ssrf-test ')) {
    const arg = normalized.slice('ssrf-test'.length).trim();
    if (!arg) {
      return {
        ok: true,
        elapsedMs: Math.round((performance.now() - start) * 10) / 10,
        message: [
          'Usage: ssrf-test <url>',
          'Examples:',
          '  ssrf-test http://127.0.0.1:8080/health',
          '  ssrf-test http://169.254.169.254/latest/meta-data/',
          '  ssrf-test http://127.0.0',
          '  ssrf-test https://example.com/status',
        ].join('\n'),
      };
    }

    const res = classifySsrfTarget(arg);
    return {
      ok: true,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: [
        `[STRATAPULSE SSRF DEFENSE SIMULATOR]`,
        `  Input:      ${arg}`,
        `  Normalized: ${res.normalized}`,
        `  Verdict:    ${res.allowed ? 'ALLOW (Public Egress)' : 'BLOCK (Rejected Before Dial)'}`,
        `  Rule Code:  ${res.code}`,
        `  Detail:     ${res.detail}`,
      ].join('\n'),
    };
  }

  let sqlToRun = trimmed;
  if (lower === 'show tables') {
    sqlToRun = "SELECT name AS table_name, type FROM sqlite_master WHERE type = 'table' ORDER BY name;";
  } else if (lower === 'projects') {
    sqlToRun = 'SELECT id, title, category, year, primary_stack FROM projects ORDER BY id;';
  } else if (lower === 'skills') {
    sqlToRun = 'SELECT category, name, experience_level, role_track FROM skills ORDER BY category, id;';
  } else if (lower === 'experience') {
    sqlToRun = 'SELECT company, role, period, environments, focus_area FROM experience ORDER BY id;';
  } else if (lower === 'certifications') {
    sqlToRun = 'SELECT title, issuer, date_or_scope, category FROM certifications ORDER BY id;';
  } else if (lower === 'contact') {
    sqlToRun = `SELECT ${esc(PERSON.name)} AS name, ${esc(PERSON.email)} AS email, ${esc(PERSON.phone)} AS phone, ${esc(PERSON.links.github)} AS github, ${esc(PERSON.links.linkedin)} AS linkedin, ${esc(PERSON.links.x)} AS x_profile;`;
  }

  if (BLOCKED_KEYWORDS.test(sqlToRun)) {
    return {
      ok: false,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message:
        '[READ-ONLY SANDBOX] Destructive or mutating SQL (INSERT, UPDATE, DELETE, DROP, ALTER, CREATE, ATTACH) is blocked. Only SELECT, WITH, EXPLAIN QUERY PLAN, and PRAGMA table_info(...) are permitted.',
    };
  }

  const startsValid =
    /^(SELECT|WITH|EXPLAIN\s+QUERY\s+PLAN|PRAGMA\s+table_info)\b/i.test(sqlToRun.trim());
  if (!startsValid) {
    return {
      ok: false,
      elapsedMs: Math.round((performance.now() - start) * 10) / 10,
      message: `Unrecognized command or unsupported SQL statement: "${trimmed}". Type "help" for commands or run a SELECT query.`,
    };
  }

  try {
    const db = await getPortfolioDatabase();
    const results = db.exec(sqlToRun);
    const elapsedMs = Math.round((performance.now() - start) * 100) / 100;

    if (!results || results.length === 0) {
      return {
        ok: true,
        columns: [],
        rows: [],
        message: 'Query executed successfully (0 rows returned).',
        elapsedMs,
        resolvedSql: sqlToRun,
      };
    }

    const first = results[0];
    const rows = first.values.map((row) =>
      row.map((cell) => (cell instanceof Uint8Array ? `[Blob ${cell.length}B]` : cell)),
    );

    return {
      ok: true,
      columns: first.columns,
      rows,
      elapsedMs,
      resolvedSql: sqlToRun,
    };
  } catch (err) {
    const elapsedMs = Math.round((performance.now() - start) * 100) / 100;
    return {
      ok: false,
      elapsedMs,
      message: `SQLite Error: ${err instanceof Error ? err.message : String(err)}`,
    };
  }
}

export interface QueryBenchmarkSide {
  elapsedMs: number;
  planSteps: string[];
  matchedRows: number;
}

export interface LiveQueryBenchmarkResult {
  rowCount: number;
  seedMs: number;
  sql: string;
  indexSql: string;
  unindexed: QueryBenchmarkSide;
  indexed: QueryBenchmarkSide;
  speedupFactor: number;
}

export async function runLiveQueryBenchmark(
  rowCount = 30000,
): Promise<LiveQueryBenchmarkResult> {
  const SQL = await initSqlJs({
    locateFile: () => '/wasm/sql-wasm.wasm',
  });
  const benchDb = new SQL.Database();

  try {
    const seedStart = performance.now();
    benchDb.run(`
      CREATE TABLE telemetry_orders (
        id INTEGER PRIMARY KEY,
        service_id TEXT NOT NULL,
        status TEXT NOT NULL,
        region TEXT NOT NULL,
        latency_ms INTEGER NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    const statuses = ['HEALTHY', 'HEALTHY', 'HEALTHY', 'HEALTHY', 'HEALTHY', 'HEALTHY', 'DEGRADED', 'HEALTHY'];
    const regions = ['us-east-1', 'eu-west-1', 'ap-south-1', 'us-west-2'];

    benchDb.run('BEGIN TRANSACTION;');
    const batchSize = 500;
    for (let startId = 1; startId <= rowCount; startId += batchSize) {
      const endId = Math.min(rowCount, startId + batchSize - 1);
      const tuples: string[] = [];
      for (let i = startId; i <= endId; i++) {
        const status = i % 19 === 0 ? 'DEGRADED' : statuses[i % statuses.length];
        const region = regions[i % regions.length];
        const day = String((i % 28) + 1).padStart(2, '0');
        const month = i % 3 === 0 ? '07' : i % 3 === 1 ? '06' : '08';
        const latency = status === 'DEGRADED' ? 280 + (i % 420) : 14 + (i % 65);
        tuples.push(
          `(${i},'svc-${(i % 12) + 1}','${status}','${region}',${latency},'2026-${month}-${day}')`,
        );
      }
      benchDb.run(
        `INSERT INTO telemetry_orders (id, service_id, status, region, latency_ms, created_at) VALUES ${tuples.join(',')};`,
      );
    }
    benchDb.run('COMMIT;');
    const seedMs = Math.round((performance.now() - seedStart) * 100) / 100;

    const benchmarkSql = `SELECT region, COUNT(*) AS hit_count, ROUND(AVG(latency_ms), 2) AS avg_ms
FROM telemetry_orders
WHERE status = 'DEGRADED'
  AND region = 'ap-south-1'
  AND created_at >= '2026-07-15';`;

    const indexSql =
      'CREATE INDEX idx_telemetry_status_region_date ON telemetry_orders(status, region, created_at);';

    const readPlan = () => {
      const planRes = benchDb.exec(`EXPLAIN QUERY PLAN ${benchmarkSql}`);
      if (!planRes[0]) return ['No plan emitted'];
      return planRes[0].values.map((row) => String(row[row.length - 1]));
    };

    const unindexedPlan = readPlan();
    const iterations = 6;

    const t1 = performance.now();
    let matchedRows = 0;
    for (let k = 0; k < iterations; k++) {
      const res = benchDb.exec(benchmarkSql);
      matchedRows = Number(res[0]?.values?.[0]?.[1] ?? 0);
    }
    const unindexedMs = Math.max(0.05, Math.round((performance.now() - t1) * 100) / 100);

    benchDb.run(indexSql);
    const indexedPlan = readPlan();

    const t2 = performance.now();
    for (let k = 0; k < iterations; k++) {
      benchDb.exec(benchmarkSql);
    }
    const indexedMs = Math.max(0.02, Math.round((performance.now() - t2) * 100) / 100);

    const speedupFactor = Math.round((unindexedMs / indexedMs) * 10) / 10;

    return {
      rowCount,
      seedMs,
      sql: benchmarkSql,
      indexSql,
      unindexed: {
        elapsedMs: unindexedMs,
        planSteps: unindexedPlan,
        matchedRows,
      },
      indexed: {
        elapsedMs: indexedMs,
        planSteps: indexedPlan,
        matchedRows,
      },
      speedupFactor,
    };
  } finally {
    benchDb.close();
  }
}
