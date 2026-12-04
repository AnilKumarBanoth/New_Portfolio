import { useState } from 'react';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SqlLabPanel } from './SqlLabPanel';
import { DbaShowcase } from './DbaShowcase';

interface TroubleshootingCase {
  id: string;
  title: string;
  scopeLabel: 'Hands-On Trainee Check' | 'Technical Exploration';
  tags: string[];
  situation: string;
  challenge: string;
  investigation: string;
  finding: string;
  action: string;
  learning: string;
  commandSnippet: string;
}

const ENVIRONMENT_TIERS = [
  {
    tier: 'Used Directly',
    tone: 'border-[#244B3C]/25 bg-[#DDE8D9]/70 text-[#244B3C]',
    items: [
      'MySQL 8.0 & InnoDB',
      'MySQL Shell',
      'SQL Validation Queries',
      'mysqldump Backups',
      'Linux / Unix CLI',
      'Docker Containers',
      'Python & Shell Scripts',
    ],
  },
  {
    tier: 'Supported & Checked',
    tone: 'border-[#879F83]/45 bg-[#EFF5F4] text-[#26332D]',
    items: [
      'InnoDB Cluster & Router',
      'Group Replication',
      'GTID State Checks',
      'Binary Logs (binlogs)',
      'ClickHouse Workloads',
      'PostgreSQL',
      'Kubernetes Pod Health',
      'Jenkins CI/CD Checks',
    ],
  },
  {
    tier: 'Explored & Learned',
    tone: 'border-[#C57C56]/35 bg-[#F5E7DF]/70 text-[#8F4624]',
    items: [
      'MySQL Monitoring',
      'Prometheus Exporter & PMM Client',
      'MariaDB & SQL Server',
      'Oracle & MongoDB Checks',
      'AWS RDS / Aurora & Azure DB',
    ],
  },
];

const RESPONSIBILITIES = [
  {
    title: 'MySQL, InnoDB & Cluster Checks',
    points: [
      'Worked with MySQL databases, InnoDB tables, and MySQL Shell status commands.',
      'Checked database system variables, connection states, and InnoDB Cluster / Group Replication member readiness.',
    ],
  },
  {
    title: 'GTID, Binary Logs & Log Triage',
    points: [
      'Reviewed GTID execution sets and binary log (binlog) fundamentals across replication workflows.',
      'Checked MySQL error logs and slow-query logs during QA, SIT, and pre-release checks.',
    ],
  },
  {
    title: 'Backup, Restore & DB Validation',
    points: [
      'Practiced and verified logical backups and test-schema restores using mysqldump and MySQL Shell.',
      'Wrote SQL validation queries (joins, aggregations, row-count and schema checks) after migrations.',
    ],
  },
  {
    title: 'Linux, Kubernetes & Monitoring',
    points: [
      'Checked Linux servers, Docker containers, Kubernetes pod states, and Jenkins post-deployment validations.',
      'Explored MySQL monitoring workflows using Prometheus exporter and PMM client concepts.',
    ],
  },
];

const TROUBLESHOOTING_CASES: TroubleshootingCase[] = [
  {
    id: 'innodb-cluster-gtid',
    title: 'MySQL InnoDB Cluster & GTID Consistency Check',
    scopeLabel: 'Hands-On Trainee Check',
    tags: ['MySQL 8.0', 'InnoDB Cluster', 'GTID', 'MySQL Shell'],
    situation:
      'Applications across QA, SIT, and Demo environments connected through MySQL Router to an InnoDB Cluster topology.',
    challenge:
      'Before schema checks or environment refreshes, we needed to confirm all cluster members were ONLINE and GTID sets were consistent across primary and secondary nodes.',
    investigation:
      'Inspected cluster status via MySQL Shell (cluster.status()), queried performance_schema.replication_group_members, and checked @@GLOBAL.gtid_executed and MySQL Router port routing.',
    finding:
      'Confirmed whether nodes remained in ONLINE quorum vs. RECOVERING states and how GTID transaction IDs track committed state without relying purely on binlog file offsets.',
    action:
      'Documented member roles, verified R/W vs. R/O routing connectivity, and escalated any non-ONLINE member or lag warnings to senior engineers before release checks.',
    learning:
      'Learned how Group Replication quorum protects consistency and why GTID makes replication state verification far clearer than manual log-position tracking.',
    commandSnippet: `SELECT MEMBER_HOST, MEMBER_ROLE, MEMBER_STATE
FROM performance_schema.replication_group_members;
SHOW GLOBAL VARIABLES LIKE 'gtid_executed';`,
  },
  {
    id: 'binlog-backup-restore',
    title: 'MySQL Binary Logs & Backup / Restore Verification',
    scopeLabel: 'Hands-On Trainee Check',
    tags: ['mysqldump', 'MySQL Shell', 'Binary Logs', 'Validation'],
    situation:
      'Scheduled backups and schema/data migrations needed verification before trusting recovery readiness.',
    challenge:
      'Taking a dump file alone does not prove a database can actually be restored cleanly or that recent transactions between snapshots can be inspected.',
    investigation:
      'Executed consistent dumps with mysqldump (--single-transaction --set-gtid-purged=ON) and MySQL Shell, restored snapshots into an isolated test schema, and explored mysqlbinlog event inspection.',
    finding:
      'Validated that restored tables matched expected row counts, constraints, and triggers, and saw how binary logs record chronological DDL/DML events for point-in-time recovery.',
    action:
      'Ran post-restore SQL checksum and count checks across key tables and documented backup verification steps in SOP notes.',
    learning:
      'A backup is only reliable after a tested restore; binlogs bridge the gap between periodic snapshots and recent committed transactions.',
    commandSnippet: `mysqldump --single-transaction --routines --triggers \\
  --set-gtid-purged=ON -u dba_ops -p app_db > snapshot.sql
mysqlbinlog --start-datetime="2026-07-14 09:00:00" mysql-bin.000142`,
  },
  {
    id: 'k8s-pod-health',
    title: 'Kubernetes Pod Health: CrashLoopBackOff, Terminating & Readiness',
    scopeLabel: 'Technical Exploration',
    tags: ['Kubernetes', 'Docker', 'Linux', 'Readiness Probes'],
    situation:
      'Containerized services deployed through CI/CD pipelines depend directly on database availability and valid environment configuration at startup.',
    challenge:
      'During operational checks, containers can enter CrashLoopBackOff, stall in Terminating state, or fail Readiness Probes—preventing traffic from reaching healthy workloads.',
    investigation:
      'Checked pod states and events with kubectl get pods, kubectl describe pod, and container logs (kubectl logs --previous), verifying whether failures stemmed from unreachable DB hosts, bad credentials, or slow startup.',
    finding:
      'Observed how readiness probes isolate unhealthy pods from Service endpoints while liveness restarts handle hung processes, and how finalizers or stuck volumes delay Terminating pods.',
    action:
      'Verified database connectivity and environment endpoints from container checks and reported detailed pod/event diagnostics cleanly during deployment verification.',
    learning:
      'Database operations cannot be separated from Linux and Kubernetes diagnostics—many "database issues" appear first as application readiness or network errors.',
    commandSnippet: `kubectl get pods -n app-env
kubectl describe pod <pod-name> -n app-env
kubectl logs <pod-name> -n app-env --previous`,
  },
  {
    id: 'monitoring-pmm-prometheus',
    title: 'MySQL Monitoring, Slow-Query Logs & Prometheus / PMM Exploration',
    scopeLabel: 'Technical Exploration',
    tags: ['Slow-Query Log', 'Prometheus Exporter', 'PMM Client', 'EXPLAIN'],
    situation:
      'Query slowdowns and connection spikes require visibility beyond one-off manual SQL checks.',
    challenge:
      'Understanding how teams correlate slow SQL statements with InnoDB buffer pool, CPU, connection counts, and replication lag over time.',
    investigation:
      'Reviewed MySQL error and slow-query logs alongside EXPLAIN execution plans, and explored how Prometheus mysqld_exporter and Percona Monitoring and Management (PMM) client collect time-series DB metrics.',
    finding:
      'Saw how missing composite index prefixes trigger full table scans (type=ALL) and how PMM/Prometheus dashboards expose query latency trends and lock waits early.',
    action:
      'Practiced query plan verification in MySQL and built an in-browser 50k-row SQLite EXPLAIN QUERY PLAN benchmark in this portfolio to demonstrate index selectivity.',
    learning:
      'Monitoring turns reactive firefighting into measurable diagnostics by pairing OS/DB metrics with query-level execution analysis.',
    commandSnippet: `EXPLAIN SELECT region, COUNT(*)
FROM telemetry_orders
WHERE status = 'DEGRADED' AND region = 'ap-south-1';`,
  },
];

const BEYOND_SQL_LESSONS = [
  {
    title: 'Database consistency protects business truth',
    type: 'Hands-On',
    detail: 'Constraints, transactions, and post-migration SQL checks prevent silent data drift across environments.',
  },
  {
    title: 'Tested restore matters more than backup creation',
    type: 'Hands-On',
    detail: 'Restoring snapshots into isolated schemas and checking row counts proves recoverability before emergencies happen.',
  },
  {
    title: 'Binary logs record the timeline between backups',
    type: 'Hands-On + Concept',
    detail: 'Understanding binlog structure clarifies how point-in-time recovery and replication catch up safely.',
  },
  {
    title: 'GTID simplifies replication workflows',
    type: 'Hands-On + Concept',
    detail: 'Global Transaction Identifiers give every committed transaction a cluster-wide identity, making failover checks cleaner.',
  },
  {
    title: 'Monitoring & health checks catch issues early',
    type: 'Conceptual',
    detail: 'Slow-query logs, Prometheus exporters, and PMM dashboards surface lock waits and connection saturation before outages.',
  },
  {
    title: 'Databases and app services depend tightly on each other',
    type: 'Hands-On',
    detail: 'Pool exhaustion, schema mismatches, or readiness failures affect both layers together.',
  },
  {
    title: 'Linux & Kubernetes speed up root-cause checks',
    type: 'Hands-On',
    detail: 'Inspecting logs, ports, pod events, and CrashLoopBackOff traces separates infra issues from SQL bugs quickly.',
  },
  {
    title: 'Validation completes the task, not just execution',
    type: 'Hands-On',
    detail: 'No migration or operational check is finished until schema, row counts, and app connectivity are verified.',
  },
];

export function DbaExperienceSection() {
  const [selectedCaseId, setSelectedCaseId] = useState(TROUBLESHOOTING_CASES[0].id);
  const [labTab, setLabTab] = useState<'sql-lab' | 'benchmark'>('sql-lab');

  const activeCase =
    TROUBLESHOOTING_CASES.find((c) => c.id === selectedCaseId) ?? TROUBLESHOOTING_CASES[0];

  return (
    <section id="dba-experience" className="border-t border-[#244B3C]/12 bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3.5 py-1 text-xs font-bold text-[#244B3C]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>DBA Internship · Vision Waves Technologies (Jun – Aug 2026)</span>
            </span>
            <span className="text-xs font-semibold text-[#54635A]">
              Development · QA · SIT · Demo · Production
            </span>
          </div>

          <h2 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
            Database Operations, Troubleshooting &amp; Learning Journey
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#3D4E45] sm:text-base">
            My internship as a Software Trainee (DBA) gave me practical exposure to relational and
            analytical databases, backup/restore verification, Linux &amp; Kubernetes health checks,
            and production operations discipline—honestly separating hands-on tasks from concepts
            explored.
          </p>
        </div>

        {/* A. My Working Environment */}
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
            <Server className="h-4 w-4" aria-hidden="true" />
            <span>A · My Working Environment</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-medium text-[#26332D]">
            Multi-Environment Database &amp; Server Stack
          </h3>
          <p className="mt-1.5 text-sm text-[#54635A]">
            Supported workflows across 5 lifecycle environments (Dev, QA, SIT, Demo, Production),
            distinguishing direct hands-on tools from explored monitoring/ecosystem technologies.
          </p>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {ENVIRONMENT_TIERS.map((group) => (
              <div
                key={group.tier}
                className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5"
              >
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-bold ${group.tone}`}
                >
                  {group.tier}
                </span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#244B3C]/12 bg-[#F6F4EC] px-3 py-1 text-xs font-medium text-[#26332D]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* B. Tasks and Responsibilities */}
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#244B3C]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>B · Tasks &amp; Responsibilities</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl font-medium text-[#26332D]">
            Verified Trainee Operations &amp; Validation Checks
          </h3>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {RESPONSIBILITIES.map((resp) => (
              <div
                key={resp.title}
                className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/70 p-5"
              >
                <h4 className="text-sm font-bold text-[#26332D]">{resp.title}</h4>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#3D4E45] sm:text-sm">
                  {resp.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#244B3C]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* C. Technical Challenges and Troubleshooting (6-Step Case Studies) */}
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>C · Technical Challenges &amp; Troubleshooting</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#26332D]">
                Operational Investigations &amp; Technical Explorations
              </h3>
            </div>
            <span className="text-xs text-[#54635A]">
              Situation → Challenge → Investigation → Finding → Action → Learning
            </span>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-4">
              {TROUBLESHOOTING_CASES.map((item) => {
                const active = item.id === activeCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedCaseId(item.id)}
                    aria-pressed={active}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC] shadow-md'
                        : 'border-[#244B3C]/12 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]/40'
                    }`}
                  >
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        active
                          ? 'bg-[#DDE8D9] text-[#244B3C]'
                          : 'bg-[#EFEDE2] text-[#9E5532]'
                      }`}
                    >
                      {item.scopeLabel}
                    </span>
                    <div className="mt-2 text-sm font-bold leading-snug">{item.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-3xl border border-[#244B3C]/15 bg-[#FFFEFA] p-5 sm:p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#244B3C]/10 pb-4">
                <h4 className="font-serif text-xl font-medium text-[#26332D] sm:text-2xl">
                  {activeCase.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeCase.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#244B3C]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { num: '1', label: 'Situation', text: activeCase.situation },
                  { num: '2', label: 'Challenge', text: activeCase.challenge },
                  { num: '3', label: 'Investigation', text: activeCase.investigation },
                  { num: '4', label: 'Finding', text: activeCase.finding },
                  { num: '5', label: 'Action', text: activeCase.action },
                  { num: '6', label: 'Learning', text: activeCase.learning },
                ].map((step) => (
                  <div
                    key={step.label}
                    className={`rounded-2xl border p-4 ${
                      step.num === '6'
                        ? 'border-[#244B3C]/25 bg-[#DDE8D9]/55'
                        : 'border-[#244B3C]/10 bg-[#F6F4EC]/75'
                    }`}
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E5532]">
                      {step.num}. {step.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3D4E45] sm:text-sm">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="landscape-code-panel mt-4 rounded-2xl p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#A8C5C7]">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reference Diagnostic Commands</span>
                </div>
                <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed text-[#F6F4EC]">
                  <code>{activeCase.commandSnippet}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* D. Beyond SQL: What I Learned Working with Databases */}
        <div className="landscape-card rounded-3xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#244B3C]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>D · Engineering Reflections</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-normal text-[#26332D] sm:text-4xl">
            Beyond SQL: What I Learned Working with Databases
          </h3>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BEYOND_SQL_LESSONS.map((lesson) => (
              <div
                key={lesson.title}
                className="flex flex-col justify-between rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] px-2.5 py-0.5 text-[10px] font-bold text-[#9E5532]">
                    {lesson.type}
                  </span>
                  <h4 className="mt-2.5 text-sm font-bold leading-snug text-[#26332D]">
                    {lesson.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#54635A]">{lesson.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive SQLite Lab & 50k Query Benchmark */}
        <div className="space-y-4">
          <div className="landscape-card flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#244B3C]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Interactive Database Verification</span>
              </div>
              <p className="mt-1 text-xs text-[#54635A]">
                Test live in-browser SQL queries on sample DBA check tables or run the 50k-row
                composite index EXPLAIN benchmark.
              </p>
            </div>
            <div
              className="inline-flex rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] p-1"
              role="tablist"
              aria-label="Database interactive tools"
            >
              <button
                type="button"
                role="tab"
                aria-selected={labTab === 'sql-lab'}
                onClick={() => setLabTab('sql-lab')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  labTab === 'sql-lab'
                    ? 'bg-[#244B3C] text-[#F6F4EC]'
                    : 'text-[#3D4E45] hover:text-[#244B3C]'
                }`}
              >
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SQL Lab</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={labTab === 'benchmark'}
                onClick={() => setLabTab('benchmark')}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  labTab === 'benchmark'
                    ? 'bg-[#244B3C] text-[#F6F4EC]'
                    : 'text-[#3D4E45] hover:text-[#244B3C]'
                }`}
              >
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Runbooks &amp; 50k Benchmark</span>
              </button>
            </div>
          </div>

          {labTab === 'sql-lab' ? <SqlLabPanel /> : <DbaShowcase />}
        </div>
      </div>
    </section>
  );
}
