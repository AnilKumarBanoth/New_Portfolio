import { useEffect, useState } from 'react';
import { Database, Play, RotateCcw, Table2, Terminal } from 'lucide-react';
import { executeTerminalCommand, getPortfolioDatabase, type SqlExecutionOutcome } from '../lib/sqliteEngine';
import { useStudio } from '../context/StudioContext';

interface SampleQuery {
  id: string;
  label: string;
  description: string;
  sql: string;
}

const SAMPLE_QUERIES: SampleQuery[] = [
  {
    id: 'ops-checks',
    label: 'DBA Health Checks',
    description: 'Inspect sample MySQL InnoDB, ClickHouse & PostgreSQL check records.',
    sql: 'SELECT environment, engine, check_type, status, latency_ms FROM db_ops_checks;',
  },
  {
    id: 'core-skills',
    label: 'Core Verified Skills',
    description: 'Filter verified skills used directly across projects and internship work.',
    sql: "SELECT name, category, experience_level FROM skills WHERE experience_level = 'Used Directly';",
  },
  {
    id: 'featured-work',
    label: 'Portfolio Projects',
    description: 'Query project titles, categories, and primary technology stacks.',
    sql: 'SELECT title, category, year, primary_stack FROM projects;',
  },
  {
    id: 'experience-summary',
    label: 'Experience & Education',
    description: 'List verified experience timelines and technical focus pillars.',
    sql: 'SELECT role, company, period, focus_area FROM experience;',
  },
];

const SCHEMA_TABLES = [
  { name: 'db_ops_checks', columns: 'id, environment, engine, check_type, status, latency_ms, notes' },
  { name: 'projects', columns: 'id, slug, title, category, year, primary_stack, github_url, featured' },
  { name: 'skills', columns: 'id, name, category, experience_level, role_track' },
  { name: 'experience', columns: 'id, company, role, period, environments, focus_area' },
  { name: 'certifications', columns: 'id, title, issuer, date_or_scope, category' },
];

export function SqlLabPanel() {
  const { openTerminal } = useStudio();
  const [selectedId, setSelectedId] = useState(SAMPLE_QUERIES[0].id);
  const [sqlText, setSqlText] = useState(SAMPLE_QUERIES[0].sql);
  const [outcome, setOutcome] = useState<SqlExecutionOutcome | null>(null);
  const [running, setRunning] = useState(false);
  const [dbReady, setDbReady] = useState(false);

  const runQuery = async (query: string) => {
    setRunning(true);
    try {
      const res = await executeTerminalCommand(query);
      setOutcome(res);
    } finally {
      setRunning(false);
    }
  };

  useEffect(() => {
    let active = true;
    getPortfolioDatabase()
      .then(() => {
        if (!active) return;
        setDbReady(true);
        return executeTerminalCommand(SAMPLE_QUERIES[0].sql).then((res) => {
          if (active) setOutcome(res);
        });
      })
      .catch(() => {
        if (active) setDbReady(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectExample = (q: SampleQuery) => {
    setSelectedId(q.id);
    setSqlText(q.sql);
    runQuery(q.sql);
  };

  const handleReset = () => {
    const first = SAMPLE_QUERIES[0];
    setSelectedId(first.id);
    setSqlText(first.sql);
    runQuery(first.sql);
  };

  return (
    <div className="landscape-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3.5 py-1 text-[0.86rem] font-semibold text-[#244B3C]">
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>In-Browser SQLite WASM · Sample Demonstration Data</span>
          </span>
          <h3 className="mt-3 font-display text-2xl font-normal text-[#26332D] sm:text-3xl">
            Explore the Database Lab
          </h3>
          <p className="mt-1.5 max-w-2xl text-[1rem] leading-relaxed text-[#54635A]">
            Inspect a real client-side SQLite schema populated with sample operational checks and
            verified portfolio records. Choose an example query below or edit a read-only{' '}
            <code className="rounded bg-[#EFEDE2] px-1.5 py-0.5 font-mono text-[0.9rem] text-[#244B3C]">
              SELECT
            </code>{' '}
            statement.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-1.5 text-[0.9rem] font-semibold text-[#26332D] transition hover:border-[#244B3C]"
          >
            <RotateCcw className="h-4 w-4 text-[#C57C56]" aria-hidden="true" />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={() => openTerminal(sqlText)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#EFEDE2] px-4 py-1.5 text-[0.9rem] font-semibold text-[#244B3C] transition hover:bg-[#DDE8D9]"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>Full Terminal Modal</span>
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Sample Schema & Selectable Example Queries */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
                <Table2 className="h-4 w-4" aria-hidden="true" />
                <span>Sample Schema</span>
              </span>
              <span className="font-mono text-[0.82rem] text-[#54635A]">
                {dbReady ? 'WASM Ready' : 'Loading…'}
              </span>
            </div>
            <div className="mt-3 space-y-2">
              {SCHEMA_TABLES.map((tbl) => (
                <div
                  key={tbl.name}
                  className="rounded-xl border border-[#244B3C]/10 bg-[#FFFEFA] px-3 py-2"
                >
                  <div className="font-mono text-[0.9rem] font-semibold text-[#244B3C]">{tbl.name}</div>
                  <div className="mt-0.5 font-mono text-[0.82rem] leading-relaxed text-[#54635A]">
                    {tbl.columns}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-[0.86rem] font-bold uppercase tracking-wider text-[#54635A]">
              Selectable Example Queries
            </div>
            <div className="grid gap-2">
              {SAMPLE_QUERIES.map((q) => {
                const active = q.id === selectedId;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleSelectExample(q)}
                    className={`rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      active
                        ? 'border-[#244B3C] bg-[#DDE8D9]/70 text-[#26332D]'
                        : 'border-[#244B3C]/12 bg-[#FFFEFA] text-[#3D4E45] hover:border-[#244B3C]/35'
                    }`}
                  >
                    <div className="text-[0.94rem] font-bold text-[#26332D]">{q.label}</div>
                    <div className="mt-0.5 text-[0.88rem] text-[#54635A]">{q.description}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: SQL Editor & Readable Result Table */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="landscape-code-panel rounded-2xl p-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="inline-sql-editor" className="font-mono text-[0.86rem] text-[#A8C5C7]">
                Read-Only SQL Query (Sample Data)
              </label>
              <button
                type="button"
                disabled={running || !sqlText.trim()}
                onClick={() => runQuery(sqlText)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#DDE8D9] px-4 py-1 font-mono text-[0.88rem] font-semibold text-[#244B3C] transition hover:bg-[#FFFEFA] disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{running ? 'Running…' : 'Run Query'}</span>
              </button>
            </div>
            <textarea
              id="inline-sql-editor"
              rows={3}
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              className="mt-2.5 w-full resize-y rounded-xl border border-white/15 bg-[#13251E] p-3 font-mono text-[0.9rem] leading-relaxed text-[#F6F4EC] focus:border-[#A8C5C7] focus:outline-none"
            />
          </div>

          <div className="flex-1 rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#244B3C]/10 pb-2.5">
              <span className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">
                Query Output
              </span>
              {outcome?.ok && outcome.rows && (
                <span className="font-mono text-[0.84rem] text-[#54635A]">
                  {outcome.rows.length} row(s) · {outcome.elapsedMs} ms
                </span>
              )}
            </div>

            {!outcome ? (
              <p className="py-8 text-center text-[0.92rem] text-[#54635A]">
                Initializing SQLite database…
              </p>
            ) : !outcome.ok ? (
              <div className="mt-3 rounded-xl border border-[#C57C56]/40 bg-[#F5E7DF] p-3 text-[0.92rem] text-[#8F4624]">
                {outcome.message}
              </div>
            ) : outcome.columns && outcome.columns.length > 0 ? (
              <div className="mt-3 overflow-x-auto rounded-xl border border-[#244B3C]/12">
                <table className="w-full border-collapse text-left text-[0.88rem]">
                  <thead className="bg-[#EFEDE2] text-[0.84rem] font-bold uppercase tracking-wider text-[#244B3C]">
                    <tr>
                      {outcome.columns.map((col) => (
                        <th key={col} className="whitespace-nowrap px-3 py-2.5">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#244B3C]/10">
                    {outcome.rows?.slice(0, 12).map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#F6F4EC]/80">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="max-w-[220px] truncate px-3 py-2 text-[#26332D]"
                            title={cell === null ? 'NULL' : String(cell)}
                          >
                            {cell === null ? (
                              <span className="font-mono text-[#54635A]">NULL</span>
                            ) : (
                              String(cell)
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-[#EFEDE2] p-3 font-mono text-[0.9rem] text-[#26332D]">
                {outcome.message}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
