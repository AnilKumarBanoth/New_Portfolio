export interface DbaModule {
  id: string;
  title: string;
  badge: string;
  imageUrl: string;
  imageAlt: string;
  summary: string;
  workflowSteps: string[];
  sqlOrCli: string;
  sqlTitle: string;
  notes: string;
}

export const DBA_MODULES: DbaModule[] = [
  {
    id: 'innodb-cluster',
    title: 'MySQL InnoDB Cluster & Group Replication',
    badge: 'High Availability · CV Verified',
    imageUrl: '/images/topics/dba-innodb.jpg',
    imageAlt: 'Three synchronized MySQL InnoDB Cluster quorum nodes linked through a central router bridge',
    summary:
      'Cluster topology monitoring across MySQL Router, Group Replication, and GTID-based primary/secondary nodes—verifying quorum health and read/write routing readiness.',
    workflowSteps: [
      'Inspect cluster.status() via MySQL Shell to confirm R/W primary & R/O secondaries are ONLINE.',
      'Check GTID executed sets (@@GLOBAL.gtid_executed) across members before failover or maintenance.',
      'Validate MySQL Router port bindings (6446 R/W, 6447 R/O) and application connection pools.',
    ],
    sqlTitle: 'GTID & Replication Health Check (Synthetic Diagnostic)',
    sqlOrCli: `SELECT
  MEMBER_ID,
  MEMBER_HOST,
  MEMBER_ROLE,
  MEMBER_STATE,
  MEMBER_VERSION
FROM performance_schema.replication_group_members
ORDER BY MEMBER_ROLE DESC;

SHOW GLOBAL VARIABLES LIKE 'gtid_executed';`,
    notes: 'Grounded in Vision Waves Technologies trainee operations supporting MySQL InnoDB Cluster, MySQL Router, Group Replication, and GTID monitoring.',
  },
  {
    id: 'backup-recovery',
    title: 'Backup Verification & Point-in-Time Recovery',
    badge: 'mysqldump · MySQL Shell · Binlogs',
    imageUrl: '/images/topics/dba-backup.jpg',
    imageAlt: 'Chronological binary-log and snapshot plates aligned on a recovery rail beside a vault dial',
    summary:
      'Consistent logical backups and binary-log replay workflows designed to validate recoverability across Development, QA, SIT, and Production.',
    workflowSteps: [
      'Execute consistent snapshot backup using --single-transaction and --set-gtid-purged=ON (or MySQL Shell util.dumpInstance).',
      'Verify backup integrity by restoring into an isolated validation schema and running row-count & checksum SQL checks.',
      'Use mysqlbinlog with GTID boundaries or timestamp windows to replay committed transactions cleanly.',
    ],
    sqlTitle: 'Consistent Logical Dump & Binlog Inspection',
    sqlOrCli: `# Logical snapshot with single-transaction consistency
mysqldump --single-transaction --routines --triggers \\
  --set-gtid-purged=ON -u dba_ops -p app_db > app_db_snapshot.sql

# Inspect binary log events for recovery window (synthetic example)
mysqlbinlog --start-datetime="2026-07-14 09:00:00" \\
  --stop-datetime="2026-07-14 09:45:00" mysql-bin.000142 | head -n 40`,
    notes: 'Grounded in CV-documented backup/restore testing, schema/data migration, and disaster recovery verification.',
  },
  {
    id: 'slow-query-tuning',
    title: 'Slow-Query Diagnostics & Index Validation',
    badge: 'InnoDB · Execution Plans',
    imageUrl: '/images/topics/dba-tuning.jpg',
    imageAlt: 'Optical B-tree index prism sorting unindexed rays into parallel mineral-teal execution paths',
    summary:
      'Investigating MySQL error and slow-query logs alongside EXPLAIN execution plans to catch full table scans before they degrade production latency.',
    workflowSteps: [
      'Review MySQL slow-query log entries and high-rows-examined statements during QA/SIT/Production checks.',
      'Run EXPLAIN / EXPLAIN ANALYZE to spot type=ALL scans and missing composite index prefixes.',
      'Validate index selectivity and verify improved query plan cost post-migration.',
    ],
    sqlTitle: 'Execution Plan Verification (Synthetic Orders Table)',
    sqlOrCli: `EXPLAIN
SELECT customer_id, COUNT(*) AS orders, SUM(total_amount) AS spend
FROM orders
WHERE status = 'COMPLETED'
  AND created_at >= '2026-07-01'
GROUP BY customer_id;

-- Recommended composite index: (status, created_at, customer_id)`,
    notes: 'Matches Vision Waves Technologies experience reviewing MySQL error/slow-query logs and supporting index/query-tuning tasks.',
  },
  {
    id: 'clickhouse-k8s',
    title: 'ClickHouse Analytics & Kubernetes Stateful Ops',
    badge: 'ClickHouse · Docker · K8s',
    imageUrl: '/images/topics/dba-clickhouse.jpg',
    imageAlt: 'Columnar ClickHouse storage columns aligned next to modular Kubernetes container pods',
    summary:
      'Separating transactional OLTP workloads (InnoDB) from columnar analytical event queries (ClickHouse) while running containerized database workflows on Linux & Kubernetes.',
    workflowSteps: [
      'Keep transactional CRUD isolated in InnoDB/PostgreSQL with strict foreign-key and row-level locking integrity.',
      'Use ClickHouse columnar tables for fast time-series aggregations and operational log inspection.',
      'Validate container health, persistent volume mounts, and post-deployment smoke queries across Jenkins CI/CD rollouts.',
    ],
    sqlTitle: 'Operational Container & Post-Deployment Check',
    sqlOrCli: `# Verify pod readiness & run read-only post-deployment validation
kubectl get pods -n data-ops -l app=db-service
kubectl exec -n data-ops deploy/api-gateway -- \\
  python3 scripts/validate_schema_integrity.py --env sit`,
    notes: 'Grounded in CV-verified ClickHouse, InnoDB, Linux/Unix, Docker, Kubernetes, and Jenkins post-deployment checks.',
  },
];
