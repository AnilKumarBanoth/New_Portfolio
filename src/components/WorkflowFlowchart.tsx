import type { CaseStudyDiagramNode } from '../data/projects';

/**
 * Connected inline SVG + responsive stage flowchart rendered inside Case Study Drawer & Full Page.
 * Styled in The Living Landscape palette (warm ivory, sage, forest green, terracotta).
 */
export function WorkflowFlowchart({
  steps,
  title = 'Architecture & Process Workflow',
}: {
  steps: CaseStudyDiagramNode[];
  title?: string;
}) {
  if (steps.length === 0) return null;

  return (
    <div className="rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2]/80 p-4 text-[#26332D] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[0.88rem] font-bold uppercase tracking-wider text-[#244B3C]">{title}</h3>
        <span className="font-mono text-[0.84rem] text-[#54635A]">{steps.length} connected stages</span>
      </div>

      {/* Connected SVG Flow Track on md+ and clean grid on small viewports */}
      <div className="mt-4 overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${steps.length * 190} 96`}
          className="hidden h-24 w-full min-w-[540px] md:block"
          role="img"
          aria-label={`Workflow diagram showing stages: ${steps.map((s) => s.label).join(' to ')}`}
        >
          <defs>
            <marker
              id="wf-arrow-forest"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L7,3 L0,6 z" fill="#244B3C" />
            </marker>
          </defs>

          {steps.map((step, i) => {
            const x = i * 190 + 6;
            const hasNext = i < steps.length - 1;
            const isPrimary = i % 2 === 0;
            return (
              <g key={step.label}>
                <rect
                  x={x}
                  y={10}
                  width={158}
                  height={76}
                  rx={14}
                  fill="#FFFEFA"
                  stroke={isPrimary ? '#244B3C' : '#879F83'}
                  strokeOpacity={isPrimary ? 0.45 : 0.6}
                  strokeWidth={1.3}
                />
                <rect
                  x={x + 12}
                  y={19}
                  width={28}
                  height={18}
                  rx={9}
                  fill={isPrimary ? '#DDE8D9' : '#F3E5DC'}
                />
                <text
                  x={x + 26}
                  y={31}
                  textAnchor="middle"
                  fill={isPrimary ? '#244B3C' : '#9E5532'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  0{i + 1}
                </text>
                <text
                  x={x + 12}
                  y={52}
                  fill="#26332D"
                  fontSize="11"
                  fontFamily="Manrope, sans-serif"
                  fontWeight="700"
                >
                  {step.label.length > 20 ? `${step.label.slice(0, 19)}…` : step.label}
                </text>
                <text
                  x={x + 12}
                  y={69}
                  fill="#54635A"
                  fontSize="9.5"
                  fontFamily="Manrope, sans-serif"
                >
                  {step.sublabel.length > 24 ? `${step.sublabel.slice(0, 23)}…` : step.sublabel}
                </text>

                {hasNext && (
                  <line
                    x1={x + 158}
                    y1={48}
                    x2={x + 186}
                    y2={48}
                    stroke="#244B3C"
                    strokeOpacity={0.65}
                    strokeWidth={1.6}
                    markerEnd="url(#wf-arrow-forest)"
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="grid gap-2.5 sm:grid-cols-2 md:hidden">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className="rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] p-3"
            >
              <span className="inline-block rounded-full bg-[#DDE8D9] px-2.5 py-0.5 font-mono text-[0.82rem] font-bold text-[#244B3C]">
                0{i + 1}
              </span>
              <div className="mt-1.5 text-[0.94rem] font-bold text-[#26332D]">{step.label}</div>
              <div className="mt-0.5 text-[0.86rem] text-[#54635A]">{step.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
