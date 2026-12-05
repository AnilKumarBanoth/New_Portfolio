import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Gauge,
  Play,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { DBA_MODULES } from '../data/dbaShowcase';
import { useStudio } from '../context/StudioContext';
import { runLiveQueryBenchmark, type LiveQueryBenchmarkResult } from '../lib/sqliteEngine';

export function DbaShowcase() {
  const { markExplored } = useStudio();
  const [selectedId, setSelectedId] = useState(DBA_MODULES[0].id);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [benchResult, setBenchResult] = useState<LiveQueryBenchmarkResult | null>(null);
  const [benchRunning, setBenchRunning] = useState(false);

  const activeModule = DBA_MODULES.find((m) => m.id === selectedId) ?? DBA_MODULES[0];

  const handleRunBenchmark = async () => {
    setBenchRunning(true);
    try {
      const res = await runLiveQueryBenchmark(50000);
      setBenchResult(res);
      markExplored('dba-runbook');
    } finally {
      setBenchRunning(false);
    }
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setCopiedCmd(false);
    markExplored('dba-runbook');
  };

  const copyCommand = async () => {
    try {
      await navigator.clipboard.writeText(activeModule.sqlOrCli);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      {/* Architecture Strip */}
      <div className="landscape-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif text-xl font-medium text-[#26332D]">
              Multi-Environment Database &amp; Operations Topology
            </h3>
            <p className="mt-0.5 text-[0.9rem] text-[#54635A]">
              Workflow grounded in Vision Waves Technologies trainee operations (Dev · QA · SIT · Demo · Production)
            </p>
          </div>
          <span className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-3 py-1 text-[0.86rem] font-semibold text-[#244B3C]">
            Sample Runbook Commands
          </span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-4">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/75 p-4">
            <div className="flex items-center gap-2 text-[0.9rem] font-bold text-[#26332D]">
              <Server className="h-4 w-4 text-[#54635A]" aria-hidden="true" />
              <span>App &amp; K8s Workloads</span>
            </div>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#54635A]">
              Spring Boot, Node.js &amp; FastAPI containers across Docker, Kubernetes &amp; Jenkins pipelines.
            </p>
          </div>

          <div className="rounded-2xl border border-[#C57C56]/30 bg-[#F5E7DF]/65 p-4">
            <div className="flex items-center gap-2 text-[0.9rem] font-bold text-[#8F4624]">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
              <span>MySQL Router &amp; Pools</span>
            </div>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#54635A]">
              Primary/secondary routing, connectivity checks, and role/permission verification.
            </p>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/65 p-4">
            <div className="flex items-center gap-2 text-[0.9rem] font-bold text-[#244B3C]">
              <Database className="h-4 w-4" aria-hidden="true" />
              <span>InnoDB Cluster &amp; GTID</span>
            </div>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#54635A]">
              Group Replication quorum, binary logs, slow-query tuning &amp; ClickHouse / PostgreSQL peers.
            </p>
          </div>

          <div className="rounded-2xl border border-[#A8C5C7]/50 bg-[#E8F2F3]/75 p-4">
            <div className="flex items-center gap-2 text-[0.9rem] font-bold text-[#26332D]">
              <ShieldCheck className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
              <span>Backup &amp; DR Validation</span>
            </div>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-[#54635A]">
              mysqldump, MySQL Shell restore tests, AWS RDS/Azure snapshots &amp; SQL integrity checks.
            </p>
          </div>
        </div>
      </div>

      {/* Topic Selector + Runbook Detail */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-4">
          {DBA_MODULES.map((mod) => {
            const active = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelect(mod.id)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  active
                    ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC] shadow-md'
                    : 'border-[#244B3C]/12 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]/40'
                }`}
              >
                <div
                  className={`text-[0.82rem] font-bold uppercase tracking-wider ${
                    active ? 'text-[#DDE8D9]' : 'text-[#9E5532]'
                  }`}
                >
                  {mod.badge}
                </div>
                <div className="mt-1 text-[0.98rem] font-bold">{mod.title}</div>
              </button>
            );
          })}
        </div>

        <div className="landscape-card rounded-3xl p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3 py-0.5 text-[0.86rem] font-semibold text-[#244B3C]">
              {activeModule.badge}
            </span>
            <span className="text-[0.86rem] font-medium text-[#54635A]">Operational Runbook</span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-medium text-[#26332D]">
            {activeModule.title}
          </h3>

          <p className="mt-2.5 text-[1rem] leading-relaxed text-[#3D4E45]">{activeModule.summary}</p>

          <div className="mt-5">
            <h4 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#54635A]">
              Verification &amp; Recovery Workflow
            </h4>
            <ul className="mt-3 space-y-2.5">
              {activeModule.workflowSteps.map((step) => (
                <li key={step} className="flex items-start gap-2.5 text-[0.96rem] text-[#3D4E45]">
                  <CheckCircle2
                    className="mt-1 h-4 w-4 shrink-0 text-[#244B3C]"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="landscape-code-panel mt-5 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-mono text-[0.88rem] text-[#A8C5C7]">{activeModule.sqlTitle}</div>
              <button
                type="button"
                onClick={copyCommand}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[0.82rem] text-[#F6F4EC] transition hover:bg-white/20"
              >
                {copiedCmd ? (
                  <Check className="h-3.5 w-3.5 text-[#DDE8D9]" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{copiedCmd ? 'Copied' : 'Copy Runbook'}</span>
              </button>
            </div>
            <pre className="mt-2.5 overflow-x-auto font-mono text-[0.88rem] leading-relaxed text-[#F6F4EC]">
              <code>{activeModule.sqlOrCli}</code>
            </pre>
          </div>

          <p className="mt-4 text-[0.9rem] text-[#54635A]">{activeModule.notes}</p>
        </div>
      </div>

      {/* Live In-Browser SQLite WASM Query Plan Benchmark */}
      <div className="landscape-card rounded-3xl p-6" id="live-query-benchmark">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
              <Gauge className="h-4 w-4" aria-hidden="true" />
              <span>SQLite WASM · EXPLAIN QUERY PLAN (Sample Telemetry)</span>
            </div>
            <h3 className="mt-1.5 font-serif text-xl font-medium text-[#26332D] sm:text-2xl">
              Query Benchmark: Full Table Scan vs. Composite Index
            </h3>
            <p className="mt-1 max-w-2xl text-[0.96rem] leading-relaxed text-[#54635A]">
              Seeds 50,000 synthetic rows locally in your browser, executes the same selective query
              unindexed vs. composite-indexed, and prints real SQLite execution plans and timings.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRunBenchmark}
            disabled={benchRunning}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#244B3C] px-5 py-2 text-[0.92rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F] disabled:opacity-50"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {benchRunning
                ? 'Seeding 50,000 rows…'
                : benchResult
                  ? 'Re-run Benchmark (50k Rows)'
                  : 'Run Live Benchmark (50k Rows)'}
            </span>
          </button>
        </div>

        {benchResult ? (
          <div className="mt-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/70 px-4 py-3 text-[0.92rem] text-[#26332D]">
              <span>
                Synthetic dataset: <strong>{benchResult.rowCount.toLocaleString()}</strong> rows
                seeded in {benchResult.seedMs} ms · Matched rows:{' '}
                <strong>{benchResult.unindexed.matchedRows}</strong>
              </span>
              <span className="rounded-full bg-[#244B3C] px-3 py-1 font-mono text-[0.86rem] font-semibold text-[#F6F4EC]">
                {benchResult.speedupFactor}x faster with composite index
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-[#C57C56]/35 bg-[#F5E7DF]/55 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.9rem] font-semibold text-[#8F4624]">
                    Query A (Unindexed · 6 runs)
                  </span>
                  <span className="rounded-full border border-[#C57C56]/40 bg-[#FFFEFA] px-2.5 py-0.5 font-mono text-[0.88rem] font-semibold text-[#8F4624]">
                    {benchResult.unindexed.elapsedMs} ms
                  </span>
                </div>
                <div className="landscape-code-panel mt-3 rounded-xl p-3 font-mono text-[0.85rem]">
                  <div className="text-[0.8rem] uppercase tracking-wider text-[#A8C5C7]">
                    EXPLAIN QUERY PLAN
                  </div>
                  {benchResult.unindexed.planSteps.map((step, i) => (
                    <div key={`${step}-${i}`} className="mt-1 text-[#F5D0B8]">
                      ↳ {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#244B3C]/25 bg-[#DDE8D9]/55 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.9rem] font-semibold text-[#244B3C]">
                    Query B (Composite Indexed · 6 runs)
                  </span>
                  <span className="rounded-full border border-[#244B3C]/30 bg-[#FFFEFA] px-2.5 py-0.5 font-mono text-[0.88rem] font-semibold text-[#244B3C]">
                    {benchResult.indexed.elapsedMs} ms
                  </span>
                </div>
                <div className="landscape-code-panel mt-3 rounded-xl p-3 font-mono text-[0.85rem]">
                  <div className="text-[0.8rem] uppercase tracking-wider text-[#A8C5C7]">
                    EXPLAIN QUERY PLAN
                  </div>
                  {benchResult.indexed.planSteps.map((step, i) => (
                    <div key={`${step}-${i}`} className="mt-1 text-[#DDE8D9]">
                      ↳ {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 p-4 font-mono text-[0.86rem] text-[#3D4E45]">
              <div className="font-bold text-[#26332D]">Query Under Test</div>
              <pre className="mt-1.5 overflow-x-auto leading-relaxed">
                {`SELECT region, COUNT(*), ROUND(AVG(latency_ms), 2)
FROM telemetry_orders
WHERE status = 'DEGRADED' AND region = 'ap-south-1'
  AND created_at >= '2026-07-15';`}
              </pre>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 p-4 text-[0.92rem] leading-relaxed text-[#54635A]">
              <p>
                Click <strong className="text-[#26332D]">Run Live Benchmark (50k Rows)</strong> to
                execute live timings in your browser and inspect SQLite’s query planner before and
                after adding a composite{' '}
                <code className="font-mono text-[#244B3C]">(status, region, created_at)</code>{' '}
                index.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
