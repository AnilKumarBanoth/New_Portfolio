import { CheckCircle2, Cpu, ShieldCheck, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AiWorkflowSection() {
  const columns = [
    {
      title: 'Where AI Assisted',
      icon: Cpu,
      tone: 'border-[#A8C5C7]/55 bg-[#E8F2F3]/75 text-[#26332D]',
      badge: 'Rapid Prototyping',
      points: [
        'Explored early visual layout mockups for Borewell Master field screens before committing to React components.',
        'Accelerated initial UI scaffolding so more time went into domain math, PostgreSQL persistence, and edge cases.',
      ],
    },
    {
      title: 'What I Personally Engineered',
      icon: UserCheck,
      tone: 'border-[#244B3C]/20 bg-[#DDE8D9]/65 text-[#26332D]',
      badge: 'Core Ownership',
      points: [
        'Deterministic 15-ft drilling rod, 7"/10" casing, and daily site expense calculations validated with Zod.',
        'Supabase PostgreSQL schema design, append-only partial payment logs, offline browser fallback, and Vercel deployment.',
      ],
    },
    {
      title: 'How Output Was Validated',
      icon: ShieldCheck,
      tone: 'border-[#C57C56]/35 bg-[#F5E7DF]/65 text-[#26332D]',
      badge: 'Verification & Decisions',
      points: [
        'Cross-checked drilling formulas against real contractor billing rules and verified strict TypeScript types.',
        'Made architectural decisions independently—choosing append-only installments and offline fallback for rural connectivity.',
      ],
    },
  ];

  return (
    <section id="ai-workflow" className="border-t border-[#244B3C]/12 bg-transparent py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-6 sm:p-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
              Practical Engineering Workflow
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-4xl">
              How I Work with AI
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#54635A] sm:text-base">
              Using <strong className="text-[#26332D]">Borewell Master</strong> as a documented
              example—separating rapid AI-assisted prototyping from personal engineering ownership
              and verification.
            </p>
          </div>
          <Link
            to="/projects/jalaganga-borewells-erp"
            className="inline-flex min-h-[38px] items-center rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-4 py-1.5 text-xs font-semibold text-[#244B3C] transition hover:border-[#244B3C]"
          >
            Inspect Jalaganga ERP Case Study →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {columns.map((col) => {
            const Icon = col.icon;
            return (
              <article key={col.title} className={`rounded-3xl border p-5 sm:p-6 ${col.tone}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFFEFA] text-[#244B3C] shadow-xs">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-[#FFFEFA]/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3D4E45]">
                    {col.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#26332D]">{col.title}</h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#3D4E45] sm:text-sm">
                  {col.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#244B3C]"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
