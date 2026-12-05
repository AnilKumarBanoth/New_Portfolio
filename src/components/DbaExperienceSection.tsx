import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { EXPERIENCE } from '../data/profile';
import { SqlLabPanel } from './SqlLabPanel';
import { DbaShowcase } from './DbaShowcase';
import {
  EDITORIAL_EASE,
  LightSweep,
  RevealText,
  SCENE_VIEWPORT,
  SectionReveal,
  StaggerContainer,
  StaggerItem,
  useMotionTier,
} from './animations';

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
    tone: 'border-[#244B3C]/25 bg-[#DDE8D9]/80 text-[#244B3C]',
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
    tone: 'border-[#C57C56]/35 bg-[#F5E7DF]/80 text-[#8F4624]',
    items: [
      'MySQL Monitoring',
      'Prometheus Exporter & PMM Client',
      'MariaDB & SQL Server',
      'Oracle & MongoDB Checks',
      'AWS RDS / Aurora & Azure DB',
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
      'Inspected cluster status via MySQL Shell (cluster.status()), queried performance_schema.replication_group_members, and checked @@GLOBAL.gtid_executed and MySQL Router routing.',
    finding:
      'Confirmed whether nodes remained in ONLINE quorum vs. RECOVERING states and how GTID transaction IDs track committed state without relying purely on manual log offsets.',
    action:
      'Documented member roles, verified R/W vs. R/O routing connectivity, and escalated any non-ONLINE member or lag warnings to senior engineers before release checks.',
    learning:
      'Learned how Group Replication quorum protects consistency and why GTID makes replication state verification clearer.',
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
      'Validated that restored tables matched expected row counts, constraints, and triggers, and saw how binary logs record chronological DDL/DML events.',
    action:
      'Ran post-restore SQL row-count and constraint checks across key tables and documented backup verification steps.',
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
      'During operational checks, containers can enter CrashLoopBackOff, stall in Terminating state, or fail Readiness Probes.',
    investigation:
      'Checked pod states and events with kubectl get pods, kubectl describe pod, and container logs (kubectl logs --previous), verifying whether failures stemmed from unreachable DB hosts or config.',
    finding:
      'Observed how readiness probes isolate unhealthy pods from Service endpoints while liveness restarts handle hung processes.',
    action:
      'Verified database connectivity and environment endpoints from container checks and reported pod/event diagnostics during deployment verification.',
    learning:
      'Database operations connect directly to Linux and Kubernetes diagnostics—many database connectivity issues appear first as pod readiness errors.',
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
      'Reviewed MySQL error and slow-query logs alongside EXPLAIN execution plans, and explored how Prometheus mysqld_exporter and PMM client collect DB metrics.',
    finding:
      'Saw how missing composite index prefixes trigger full table scans (type=ALL) and how monitoring dashboards surface lock waits early.',
    action:
      'Practiced query plan verification in MySQL and built an in-browser 50k-row SQLite EXPLAIN benchmark in this portfolio.',
    learning:
      'Monitoring turns reactive firefighting into measurable diagnostics by pairing OS/DB metrics with query execution plans.',
    commandSnippet: `EXPLAIN SELECT region, COUNT(*)
FROM telemetry_orders
WHERE status = 'DEGRADED' AND region = 'ap-south-1';`,
  },
];

const BEYOND_SQL_LESSONS = [
  {
    title: 'Database consistency protects application truth',
    type: 'Hands-On',
    detail: 'Constraints, transactions, and post-migration SQL checks prevent silent data drift.',
  },
  {
    title: 'Tested restores matter more than dump files',
    type: 'Hands-On',
    detail: 'Restoring into isolated schemas and checking row counts proves real recoverability.',
  },
  {
    title: 'Binary logs capture transactions between backups',
    type: 'Hands-On + Concept',
    detail: 'Binlogs support point-in-time recovery and replication troubleshooting.',
  },
  {
    title: 'GTID simplifies replication checks',
    type: 'Hands-On + Concept',
    detail: 'Global Transaction Identifiers give every committed transaction a cluster-wide ID.',
  },
  {
    title: 'Monitoring catches bottlenecks early',
    type: 'Conceptual',
    detail: 'Slow-query logs, Prometheus exporters, and PMM surface latency and locks proactively.',
  },
  {
    title: 'Databases and app services depend on each other',
    type: 'Hands-On',
    detail: 'Connection pools, schema changes, and readiness probes tightly couple app and DB health.',
  },
  {
    title: 'Linux & Kubernetes speed up root-cause checks',
    type: 'Hands-On',
    detail: 'Inspecting logs, ports, and CrashLoopBackOff traces separates infra from SQL issues.',
  },
  {
    title: 'Validation completes the database task',
    type: 'Hands-On',
    detail: 'No change is complete until row counts, schema integrity, and app connectivity pass.',
  },
];

export function DbaExperienceSection() {
  const exp = EXPERIENCE[0];
  const [selectedCaseId, setSelectedCaseId] = useState(TROUBLESHOOTING_CASES[0].id);
  const [activeDeepDive, setActiveDeepDive] = useState<'env' | 'cases' | 'lessons' | 'lab'>('cases');
  const [labTab, setLabTab] = useState<'sql-lab' | 'benchmark'>('sql-lab');

  const timelineRef = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionTier();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 0.9], [0.08, 1]);

  const activeCase =
    TROUBLESHOOTING_CASES.find((c) => c.id === selectedCaseId) ?? TROUBLESHOOTING_CASES[0];

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#244B3C]/25 bg-gradient-to-b from-[#132920]/94 via-[#173428]/95 to-[#1D3B2F]/92 py-16 sm:py-20"
    >
      {/* Subtle dark atmospheric highlight accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#A8C5C7]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[#C57C56]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Scene Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <RevealText
              variant="directional"
              direction="left"
              as="p"
              className="text-[0.9rem] font-bold uppercase tracking-[0.18em] text-[#A8C5C7]"
            >
              Experience Chapter
            </RevealText>
            <RevealText
              variant="roll"
              delay={0.06}
              as="h2"
              className="mt-2 font-display font-normal text-[#F6F4EC]"
            >
              <LightSweep tone="cyan" delay={0.25}>
                Hands-On Database &amp; Operations Timeline
              </LightSweep>
            </RevealText>
          </div>
          <RevealText
            variant="directional"
            direction="right"
            delay={0.12}
            as="p"
            className="max-w-md text-[0.96rem] leading-[1.6] text-[#DDE8D9]"
          >
            Primary career highlight: five-environment MySQL, InnoDB Cluster, backup validation, and
            Linux/Kubernetes troubleshooting.
          </RevealText>
        </div>

        {/* Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-2 top-3 w-[3px] rounded-full bg-white/15 sm:left-3.5"
          />

          {/* Scroll-driven drawing emerald/cyan rail */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: reduced ? 1 : spineScaleY,
              originY: 0,
            }}
            className="absolute bottom-4 left-2 top-3 w-[3px] rounded-full bg-gradient-to-b from-[#A8C5C7] via-[#879F83] to-[#C57C56] sm:left-3.5"
          />

          {/* Internship Milestone Marker */}
          <motion.div
            aria-hidden="true"
            initial={reduced ? false : { scale: 0.4, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={SCENE_VIEWPORT}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="absolute -left-[2px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#A8C5C7] bg-[#132920] shadow-[0_0_16px_rgba(168,197,199,0.55)] sm:left-[5px]"
          >
            <span className="h-2 w-2 rounded-full bg-[#DDE8D9]" />
          </motion.div>

          {/* Primary Experience Card: Software Trainee (Database), Jun to Aug 2026 */}
          <SectionReveal scene="scale-depth" className="landscape-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RevealText
                variant="directional"
                direction="left"
                className="inline-flex items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#DDE8D9] px-4 py-1.5 text-[0.9rem] font-bold text-[#244B3C]"
              >
                <span className="inline-flex items-center gap-2">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>Experience · {exp.company}</span>
                </span>
              </RevealText>
              <RevealText
                variant="directional"
                direction="right"
                delay={0.08}
                className="rounded-full border border-[#C57C56]/40 bg-[#F5E7DF] px-4 py-1.5 text-[0.9rem] font-semibold text-[#8F4624]"
              >
                {exp.environments.join(' · ')}
              </RevealText>
            </div>

            <RevealText
              variant="roll"
              delay={0.1}
              as="h3"
              className="mt-4 font-display text-[clamp(1.6rem,2vw+0.7rem,2.35rem)] font-normal text-[#26332D]"
            >
              Software Trainee (Database), {exp.period}
            </RevealText>
            <RevealText
              variant="blur"
              delay={0.16}
              as="p"
              className="mt-3 max-w-3xl text-[1.05rem] leading-[1.7] text-[#3D4E45]"
            >
              {exp.summary}
            </RevealText>

            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5 lg:col-span-7">
                <h4 className="text-[1rem] font-bold uppercase tracking-wider text-[#244B3C]">
                  What I Did
                </h4>
                <StaggerContainer
                  stagger={0.08}
                  delay={0.14}
                  className="mt-3 space-y-3 text-[1rem] leading-[1.65] text-[#26332D]"
                >
                  {exp.whatIDid.map((pt) => (
                    <StaggerItem key={pt} mode="left">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-[#244B3C]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/60 p-5">
                  <h4 className="text-[1rem] font-bold uppercase tracking-wider text-[#244B3C]">
                    Verified Operational Outcomes
                  </h4>
                  <StaggerContainer
                    stagger={0.08}
                    delay={0.18}
                    className="mt-3 space-y-2.5 text-[0.98rem] leading-[1.6] text-[#26332D]"
                  >
                    {exp.measuredOutcomes.map((out) => (
                      <StaggerItem key={out} mode="up">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#244B3C]" />
                          <span>{out}</span>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>

                <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 p-5">
                  <h4 className="text-[0.95rem] font-bold uppercase tracking-wider text-[#4E5E55]">
                    Technologies &amp; Tools
                  </h4>
                  <StaggerContainer stagger={0.04} delay={0.22} className="mt-3 flex flex-wrap gap-2">
                    {exp.tools.map((tool) => (
                      <StaggerItem key={tool} mode="scale">
                        <span className="inline-block rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-3 py-1 text-[0.88rem] font-medium text-[#26332D] transition duration-200 hover:-translate-y-0.5 hover:border-[#244B3C]">
                          {tool}
                        </span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </div>
            </div>

            {/* Deep-Dive Tabs inside Experience */}
            <div className="mt-7 border-t border-[#244B3C]/12 pt-6">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Database internship details"
              >
                {[
                  { id: 'cases' as const, label: 'Troubleshooting Case Studies', icon: Wrench },
                  { id: 'env' as const, label: 'Working Environment & Stack', icon: Server },
                  { id: 'lessons' as const, label: 'Beyond SQL: What I Learned', icon: BookOpen },
                  { id: 'lab' as const, label: 'Interactive SQL Lab & Benchmark', icon: Database },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const active = activeDeepDive === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDeepDive(tab.id)}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition duration-200 hover:-translate-y-0.5 ${
                        active
                          ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC] shadow-sm'
                          : 'border-[#244B3C]/20 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Tab A: Working Environment */}
        {activeDeepDive === 'env' && (
          <motion.div
            key="env-tab"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="landscape-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-serif font-medium text-[#26332D]">
              Working Environment Across 5 Lifecycle Tiers
            </h3>
            <p className="mt-1.5 text-[1rem] text-[#4E5E55]">
              Honest breakdown of tools used directly vs. supported vs. explored conceptually.
            </p>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {ENVIRONMENT_TIERS.map((group) => (
                <div
                  key={group.tier}
                  className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-5"
                >
                  <span
                    className={`inline-block rounded-full border px-3 py-1 text-[0.88rem] font-bold ${group.tone}`}
                  >
                    {group.tier}
                  </span>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#244B3C]/15 bg-[#F6F4EC] px-3 py-1 text-[0.88rem] font-medium text-[#26332D]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tab C: Technical Challenges & Troubleshooting */}
        {activeDeepDive === 'cases' && (
          <motion.div
            key="cases-tab"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="landscape-card rounded-3xl p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#244B3C]/12 pb-5">
              <div>
                <h3 className="font-serif font-medium text-[#26332D]">
                  Database Troubleshooting &amp; Operational Investigations
                </h3>
                <p className="mt-1 text-[0.95rem] text-[#4E5E55]">
                  Situation → Challenge → Investigation → Finding → Action → Learning
                </p>
              </div>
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
                          : 'border-[#244B3C]/15 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]/40'
                      }`}
                    >
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[0.82rem] font-bold ${
                          active
                            ? 'bg-[#DDE8D9] text-[#244B3C]'
                            : 'bg-[#EFEDE2] text-[#9E5532]'
                        }`}
                      >
                        {item.scopeLabel}
                      </span>
                      <div className="mt-2 text-[0.98rem] font-bold leading-snug">{item.title}</div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-3xl border border-[#244B3C]/15 bg-[#FFFEFA] p-5 sm:p-6 lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#244B3C]/10 pb-4">
                  <h4 className="font-serif font-medium text-[#26332D]">{activeCase.title}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9]/70 px-3 py-0.5 text-[0.85rem] font-semibold text-[#244B3C]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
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
                      <div className="text-[0.88rem] font-bold uppercase tracking-wider text-[#9E5532]">
                        {step.num}. {step.label}
                      </div>
                      <p className="mt-1.5 text-[0.96rem] leading-[1.6] text-[#26332D]">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="landscape-code-panel mt-4 rounded-2xl p-4">
                  <div className="flex items-center gap-2 font-mono text-[0.88rem] text-[#A8C5C7]">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                    <span>Reference Diagnostic Commands</span>
                  </div>
                  <pre className="mt-2 overflow-x-auto font-mono text-[0.88rem] leading-relaxed text-[#F6F4EC]">
                    <code>{activeCase.commandSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tab D: Beyond SQL */}
        {activeDeepDive === 'lessons' && (
          <motion.div
            key="lessons-tab"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="landscape-card rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-serif font-medium text-[#26332D]">
              Beyond SQL: What I Learned Working with Databases
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BEYOND_SQL_LESSONS.map((lesson) => (
                <div
                  key={lesson.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4"
                >
                  <div>
                    <span className="inline-block rounded-full border border-[#244B3C]/15 bg-[#EFEDE2] px-2.5 py-0.5 text-[0.84rem] font-bold text-[#9E5532]">
                      {lesson.type}
                    </span>
                    <h4 className="mt-2.5 font-bold leading-snug text-[#26332D]">
                      {lesson.title}
                    </h4>
                    <p className="mt-1.5 text-[0.94rem] leading-[1.6] text-[#3D4E45]">
                      {lesson.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tab: Interactive SQL Lab & 50k Benchmark */}
        {activeDeepDive === 'lab' && (
          <motion.div
            key="lab-tab"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="space-y-4"
          >
            <div className="landscape-card flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-[0.95rem] font-bold uppercase tracking-wider text-[#244B3C]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Interactive Database Verification</span>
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
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition ${
                    labTab === 'sql-lab'
                      ? 'bg-[#244B3C] text-[#F6F4EC]'
                      : 'text-[#3D4E45] hover:text-[#244B3C]'
                  }`}
                >
                  <Database className="h-4 w-4" aria-hidden="true" />
                  <span>SQL Lab</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={labTab === 'benchmark'}
                  onClick={() => setLabTab('benchmark')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition ${
                    labTab === 'benchmark'
                      ? 'bg-[#244B3C] text-[#F6F4EC]'
                      : 'text-[#3D4E45] hover:text-[#244B3C]'
                  }`}
                >
                  <Activity className="h-4 w-4" aria-hidden="true" />
                  <span>Runbooks &amp; 50k Benchmark</span>
                </button>
              </div>
            </div>

            {labTab === 'sql-lab' ? <SqlLabPanel /> : <DbaShowcase />}
          </motion.div>
        )}
      </div>
    </section>
  );
}
