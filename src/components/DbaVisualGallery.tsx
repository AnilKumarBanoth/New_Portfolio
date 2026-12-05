import { Database, Layers, RefreshCw, Server, ShieldCheck, Activity } from 'lucide-react';
import { InteractiveDbaCluster3D } from './InteractiveDbaCluster3D';

interface DbaVisualCard {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  icon: typeof Database;
}

const DBA_VISUAL_CARDS: DbaVisualCard[] = [
  {
    id: 'mysql-innodb',
    label: 'A. MySQL & InnoDB Engine',
    title: 'Storage Engine, B-Tree Indexes & ACID Validation',
    subtitle:
      'Visualizing buffer pool reads, composite index selectivity checks, and SQL constraint enforcement.',
    imageUrl: '/images/dba/dba-tuning-3d.jpg',
    imageAlt: '3D studio illustration of a crystal B-tree query optimization prism splitting execution paths onto glass storage planes',
    tags: ['MySQL 8.0', 'InnoDB', 'EXPLAIN Plans'],
    icon: Database,
  },
  {
    id: 'innodb-cluster',
    label: 'B. InnoDB Cluster Topology',
    title: '3-Node Group Replication & MySQL Router Quorum',
    subtitle:
      'Primary/secondary cluster health inspection using MySQL Shell across Dev, QA, SIT, Demo, and Production.',
    imageUrl: '/images/dba/dba-innodb-3d.jpg',
    imageAlt: '3D isometric illustration of three brushed brass database cylinders joined in a triangular InnoDB Cluster replication topology',
    tags: ['MySQL Shell', 'Group Replication', 'MySQL Router'],
    icon: Layers,
  },
  {
    id: 'backup-recovery',
    label: 'C. Backup & Recovery',
    title: 'Consistent Logical Backups & Isolated Restore Drills',
    subtitle:
      'Running mysqldump & MySQL Shell exports and validating row counts and schema constraints in test schemas.',
    imageUrl: '/images/dba/dba-backup-3d.jpg',
    imageAlt: '3D technical illustration showing sequential transaction blocks along a copper rail passing through a brushed steel backup vault dial',
    tags: ['mysqldump', 'Restore Checks', 'Integrity SQL'],
    icon: ShieldCheck,
  },
  {
    id: 'binlog-gtid',
    label: 'D. Binary Logs & GTID',
    title: 'Transaction Sequencing & Replication Stream',
    subtitle:
      'Tracking Global Transaction Identifiers and binary log progression to verify zero replication drift.',
    imageUrl: '/images/dba/gtid-binlog-timeline-3d.jpg',
    imageAlt: '3D illustration of a primary database cylinder streaming ordered transaction crystals down a branched copper replication track to two replicas',
    tags: ['GTID', 'Binary Logs', 'PITR Concepts'],
    icon: RefreshCw,
  },
  {
    id: 'k8s-infra',
    label: 'E. Kubernetes & Infrastructure',
    title: 'Containerized App Pods & Database Connectivity',
    subtitle:
      'Inspecting Linux services, Docker containers, Kubernetes CrashLoopBackOff/Terminating pods, and Jenkins smoke checks.',
    imageUrl: '/images/dba/k8s-containers-3d.jpg',
    imageAlt: '3D technical render of three translucent sapphire container pods linked via cyan pipes to a central database storage cylinder',
    tags: ['Docker', 'Kubernetes', 'Linux CLI'],
    icon: Server,
  },
  {
    id: 'monitoring-clickhouse',
    label: 'F. Monitoring & ClickHouse',
    title: 'Performance Telemetry & Analytical Workloads',
    subtitle:
      'Slow-query log audits, Prometheus mysqld_exporter / PMM concepts, plus ClickHouse and PostgreSQL support.',
    imageUrl: '/images/dba/monitoring-metrics-3d.jpg',
    imageAlt: '3D frosted glass performance telemetry chart beside an aluminum database cylinder and brass pressure gauge',
    tags: ['Prometheus / PMM', 'Slow-Query Log', 'ClickHouse'],
    icon: Activity,
  },
];

/**
 * Rich visual showcase for the DBA internship section featuring an interactive 3D
 * InnoDB cluster explorer plus 6 dedicated 3D technical concept cards.
 */
export function DbaVisualGallery() {
  return (
    <div className="space-y-6">
      {/* Interactive Rotatable 3D Cluster Explorer */}
      <InteractiveDbaCluster3D />

      {/* 6 Labeled 3D Technical Architecture Visuals */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DBA_VISUAL_CARDS.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="landscape-card card-tilt-3d group flex flex-col justify-between overflow-hidden rounded-3xl p-4 sm:p-5"
            >
              <div>
                <figure className="relative overflow-hidden rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <figcaption className="absolute bottom-2 left-2 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA]/92 px-2.5 py-0.5 font-mono text-[0.75rem] font-semibold text-[#26332D] shadow-xs backdrop-blur-sm">
                    3D Concept Visual
                  </figcaption>
                </figure>

                <div className="mt-4 flex items-center gap-2 text-[0.84rem] font-bold uppercase tracking-wider text-[#9E5532]">
                  <Icon className="h-4 w-4 text-[#244B3C]" aria-hidden="true" />
                  <span>{item.label}</span>
                </div>

                <h4 className="mt-1.5 font-serif text-[1.15rem] font-medium leading-snug text-[#26332D]">
                  {item.title}
                </h4>
                <p className="mt-2 text-[0.92rem] leading-[1.6] text-[#3D4E45]">{item.subtitle}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#244B3C]/10 pt-3">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#244B3C]/15 bg-[#F6F4EC] px-2.5 py-0.5 text-[0.8rem] font-semibold text-[#244B3C]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
