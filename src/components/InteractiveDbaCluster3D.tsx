import { useState } from 'react';
import { Database, GitCommitHorizontal, Rotate3d, Server, ShieldCheck } from 'lucide-react';

interface ClusterNodeInfo {
  id: 'primary' | 'secondary-1' | 'secondary-2';
  name: string;
  role: 'PRIMARY (R/W)' | 'SECONDARY (R/O)';
  gtidState: string;
  summary: string;
  checks: string[];
  accent: string;
}

const CLUSTER_NODES: ClusterNodeInfo[] = [
  {
    id: 'primary',
    name: 'mysql-innodb-01',
    role: 'PRIMARY (R/W)',
    gtidState: 'GTID_EXECUTED · Writer Active',
    summary:
      'Handles transactional writes, binary log emission, and InnoDB redo/undo flush across Group Replication.',
    checks: [
      'SHOW GLOBAL STATUS LIKE "Threads_connected" & buffer pool metrics',
      'Group Replication MEMBER_STATE = ONLINE verification via MySQL Shell',
    ],
    accent: '#244B3C',
  },
  {
    id: 'secondary-1',
    name: 'mysql-innodb-02',
    role: 'SECONDARY (R/O)',
    gtidState: 'GTID Synced · Read Pool',
    summary:
      'Receives synchronous certification and replays binary log events for high availability & read routing.',
    checks: [
      'MySQL Router secondary port validation during QA/SIT health checks',
      'Isolated test-schema mysqldump restore verification without impacting RW traffic',
    ],
    accent: '#0E345A',
  },
  {
    id: 'secondary-2',
    name: 'mysql-innodb-03',
    role: 'SECONDARY (R/O)',
    gtidState: 'Quorum Peer · Standby',
    summary:
      'Maintains 3-node Group Replication majority quorum and validates failover readiness across restarts.',
    checks: [
      'Error log review & slow-query execution plan inspection',
      'Kubernetes/Linux host socket, disk & port availability checks',
    ],
    accent: '#9E5532',
  },
];

/**
 * Interactive CSS-3D InnoDB Cluster topology explorer.
 * Drag-free smooth slider rotation + clickable Primary/Secondary nodes; respects reduced-motion cleanly.
 */
export function InteractiveDbaCluster3D() {
  const [selectedNodeId, setSelectedNodeId] = useState<ClusterNodeInfo['id']>('primary');
  const [tiltDeg, setTiltDeg] = useState(14);

  const activeNode = CLUSTER_NODES.find((n) => n.id === selectedNodeId) ?? CLUSTER_NODES[0];

  return (
    <div className="landscape-card rounded-3xl border border-[#0E345A]/18 bg-[#FFFEFA]/95 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#244B3C]/12 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0E345A]/15 bg-[#EFF6FA] px-3 py-1 font-mono text-[0.8rem] font-semibold text-[#0B2545]">
            <Rotate3d className="h-3.5 w-3.5 text-[#154D74]" aria-hidden="true" />
            <span>Interactive 3D Concept · InnoDB Cluster Quorum</span>
          </span>
          <h4 className="mt-2 font-serif text-[1.25rem] font-medium text-[#26332D]">
            Inspect Primary &amp; Secondary Replication Nodes
          </h4>
        </div>

        <label className="hidden items-center gap-2.5 text-[0.86rem] font-medium text-[#3D4E45] md:flex">
          <span>Rotate 3D View:</span>
          <input
            type="range"
            min={-24}
            max={24}
            value={tiltDeg}
            onChange={(e) => setTiltDeg(Number(e.target.value))}
            className="w-28 cursor-pointer accent-[#244B3C]"
            aria-label="Rotate interactive 3D InnoDB Cluster view"
          />
          <span className="w-10 font-mono text-[0.82rem] text-[#244B3C]">{tiltDeg}°</span>
        </label>
      </div>

      <div className="mt-5 grid items-center gap-6 lg:grid-cols-12">
        {/* Left: Interactive 3D Cluster Stage */}
        <div className="rounded-2xl border border-[#244B3C]/12 bg-gradient-to-br from-[#EFF5F4] via-[#F6F4EC] to-[#E6EFF5] p-5 lg:col-span-7">
          <div
            className="mx-auto max-w-md py-2 transition-transform duration-300 ease-out"
            style={{
              transform: `perspective(1000px) rotateX(8deg) rotateY(${tiltDeg}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* MySQL Router Entry Layer */}
            <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-xl border border-[#0E345A]/25 bg-[#0B2545] px-4 py-2 text-[0.86rem] font-semibold text-[#F6F4EC] shadow-[0_12px_20px_-8px_rgba(11,37,69,0.45)]">
              <Server className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>MySQL Router · RW (6446) / RO (6447)</span>
            </div>

            {/* Connecting SVG Bus */}
            <svg
              viewBox="0 0 360 36"
              className="mx-auto mb-2 h-8 w-full max-w-sm"
              aria-hidden="true"
            >
              <path
                d="M180,0 L180,16 M60,16 L300,16 M60,16 L60,36 M180,16 L180,36 M300,16 L300,36"
                stroke="#154D74"
                strokeWidth="2.2"
                strokeDasharray="4 3"
                fill="none"
              />
            </svg>

            {/* 3 Clickable Isometric DB Node Cards */}
            <div className="grid gap-3 sm:grid-cols-3">
              {CLUSTER_NODES.map((node) => {
                const selected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={selected}
                    className={`group relative rounded-2xl border p-3.5 text-left transition duration-200 ${
                      selected
                        ? ' -translate-y-1 border-[#244B3C] bg-[#FFFEFA] shadow-[0_14px_24px_-10px_rgba(36,75,60,0.35)] ring-2 ring-[#244B3C]/20'
                        : 'border-[#244B3C]/18 bg-[#FFFEFA]/85 hover:-translate-y-0.5 hover:border-[#244B3C]/45'
                    }`}
                  >
                    {/* 3D Cylinder Stack Glyph */}
                    <div
                      className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{ backgroundColor: node.accent }}
                    >
                      <Database className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="font-mono text-[0.78rem] font-bold text-[#9E5532]">
                      {node.role}
                    </div>
                    <div className="mt-0.5 text-[0.88rem] font-bold text-[#26332D]">{node.name}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-3 text-center font-mono text-[0.78rem] text-[#4E5E55]">
            Click any cluster node to inspect Group Replication &amp; GTID checks (illustrative model)
          </p>
        </div>

        {/* Right: Active Node Details */}
        <div className="space-y-3 rounded-2xl border border-[#244B3C]/15 bg-[#F6F4EC]/90 p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span
              className="rounded-full px-3 py-1 font-mono text-[0.78rem] font-bold text-white"
              style={{ backgroundColor: activeNode.accent }}
            >
              {activeNode.role}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[0.8rem] text-[#244B3C]">
              <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{activeNode.gtidState}</span>
            </span>
          </div>

          <h5 className="font-serif text-[1.2rem] font-medium text-[#26332D]">{activeNode.name}</h5>
          <p className="text-[0.94rem] leading-[1.6] text-[#3D4E45]">{activeNode.summary}</p>

          <ul className="space-y-2 border-t border-[#244B3C]/10 pt-3 text-[0.9rem] text-[#26332D]">
            {activeNode.checks.map((chk) => (
              <li key={chk} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#244B3C]" aria-hidden="true" />
                <span>{chk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
