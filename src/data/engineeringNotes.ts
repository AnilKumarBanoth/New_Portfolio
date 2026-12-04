export interface EngineeringNote {
  id: string;
  adrNumber: string;
  title: string;
  domain: string;
  relatedProject: string;
  problem: string;
  constraint: string;
  tradeOff: string;
  outcome: string;
  codeRule: string;
}

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: 'ssrf-probe-guard',
    adrNumber: 'ADR-01',
    title: 'Blocking SSRF Vectors in StrataPulse Synthetic HTTP Probes',
    domain: 'Security & Distributed Probing',
    relatedProject: 'StrataPulse Reliability Platform',
    problem:
      'Allowing engineers to register arbitrary HTTP monitor URLs creates a direct Server-Side Request Forgery (SSRF) risk against cloud metadata services (169.254.169.254) and internal VPC endpoints.',
    constraint:
      'Simple hostname blacklists (e.g., matching "localhost") are trivially bypassed via DNS rebinding, hex/octal IP encoding, or HTTP 30x redirects pointing back to private ranges.',
    tradeOff:
      'Added synchronous DNS pre-resolution and strict IPv4/IPv6 CIDR filtering (loopback 127.0.0.0/8, RFC1918 private subnets, link-local) before socket dial, paired with restricted redirect handling, trading ~2–4ms probe setup latency for strict boundary safety.',
    outcome:
      'Enforced non-bypassable egress validation across Express 5 probe handlers alongside Vitest integration tests covering private CIDR and redirect rejection.',
    codeRule: `// Probe URL Validation Sequence (StrataPulse)
1. Parse URL → enforce http:/https: protocol only
2. Resolve hostname DNS A/AAAA records prior to HTTP dial
3. Reject loopback (127/8, ::1), RFC1918 (10/8, 172.16/12, 192.168/16), & link-local (169.254/16)
4. Disable blind auto-redirects or re-validate Location targets cleanly`,
  },
  {
    id: 'jalaganga-offline-sync',
    adrNumber: 'ADR-02',
    title: 'Designing Offline-Resilient State Beside Supabase PostgreSQL in Jalaganga ERP',
    domain: 'Database & Field Reliability',
    relatedProject: 'Jalaganga Borewells ERP',
    problem:
      'Borewell drilling sites operate in rural Telangana zones with intermittent mobile data; naive cloud-only forms drop customer invoices or double-charge partial payments during reconnect retries.',
    constraint:
      'Field operators cannot install desktop database agents and evaluators need zero-credential browser access, while committed payment installments must never be silently overwritten.',
    tradeOff:
      'Chose decoupled Zod-validated pricing calculations plus an append-only payment log model with local browser persistence fallback rather than full CRDT replication—keeping state reconciliation predictable and audit-friendly.',
    outcome:
      'Unified 3 disconnected paper/Google Form steps into a live Next.js + Supabase PostgreSQL application that runs both online and in persistent offline fallback mode.',
    codeRule: `// Field Resilience Pattern (Jalaganga ERP)
- Pure Pricing Function: Zod-validated (rods * 15ft, 7"/10" casing, OB, discount)
- Payment Invariant: Append installment row { mode, amount, timestamp } instead of mutating paid_total
- Persistence Switch: Supabase PG when env/network healthy -> structured localStorage fallback`,
  },
  {
    id: 'innodb-composite-indexing',
    adrNumber: 'ADR-03',
    title: 'Composite Index Column Ordering & Filesort Elimination in MySQL InnoDB',
    domain: 'Database Performance & Recovery',
    relatedProject: 'Vision Waves DBA Ops & StrataPulse',
    problem:
      'Multi-tenant health check and order history queries combining status flags, environment/region filters, and time ranges degraded into full table scans and high-memory temporary filesorts under load, while untested snapshots created hidden DR restore blind spots.',
    constraint:
      'Adding separate single-column indexes bloats InnoDB secondary index storage and write amplification across INSERT/UPDATE workloads while only partially accelerating filtered range queries.',
    tradeOff:
      'Standardized composite B-tree indexes ordered by Equality Predicates first and Bounded Range/Ordering Columns last (e.g., (status, region, created_at)), paired with isolated schema mysqldump/MySQL Shell restore validation drills.',
    outcome:
      'Eliminated type=ALL full scans on hot filtered queries, avoided temporary filesorts, and verified repeatable backup restore integrity across Dev, QA, SIT, Demo, and Production (demonstrated live in the Interactive DBA 50k Query Benchmark).',
    codeRule: `-- Leftmost-Prefix Composite Index Design (InnoDB & PostgreSQL)
WHERE status = 'DEGRADED' AND region = 'ap-south-1' AND created_at >= '2026-07-15'
-- Equality keys first (status, region), bounded range predicate last (created_at):
CREATE INDEX idx_telemetry_status_region_date ON telemetry_orders(status, region, created_at);`,
  },
];
