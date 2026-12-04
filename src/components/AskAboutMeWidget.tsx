import { useState } from 'react';
import { HelpCircle, Search, Send, X } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PERSON, SKILL_GROUPS } from '../data/profile';
import { PROJECTS } from '../data/projects';

interface QaAnswer {
  text: string;
  linkLabel?: string;
  linkHref?: string;
}

interface ChatMsg {
  role: 'assistant' | 'user';
  text: string;
  linkLabel?: string;
  linkHref?: string;
}

function sanitizeInput(raw: string): string {
  return raw.replace(/[<>]/g, '').trim().slice(0, 260);
}

/**
 * Local deterministic search across verified portfolio data.
 */
function answerFromPortfolio(queryRaw: string): QaAnswer {
  const q = queryRaw.toLowerCase();

  if (/contact|email|phone|reach|hire|linkedin|github|location|remote|cv|resume/.test(q)) {
    return {
      text: `${PERSON.name} is based in ${PERSON.location} (${PERSON.remoteNote}) and is open to DBA, Database/SQL Engineering, Software/Full-Stack, and UI/UX roles. Email: ${PERSON.email} · Phone: ${PERSON.phone}.`,
      linkLabel: 'Jump to Contact & CV',
      linkHref: '#contact',
    };
  }

  if (/dba|intern|experience|mysql|innodb|gtid|binlog|clickhouse|backup|kubernetes|prometheus|pmm/.test(q)) {
    return {
      text: `At Vision Waves Technologies (Jun–Aug 2026), Anil supported Dev, QA, SIT, Demo, and Production environments across MySQL, InnoDB Cluster, MySQL Shell, GTID, binlogs, ClickHouse, PostgreSQL, mysqldump backup/restore checks, Linux, Docker, Kubernetes, and Prometheus/PMM monitoring concepts.`,
      linkLabel: 'Explore DBA Experience',
      linkHref: '#dba-experience',
    };
  }

  if (/skill|stack|tech|postgres|java|react|figma|cloud|docker|fastapi|spring/.test(q)) {
    return {
      text: SKILL_GROUPS.map(
        (g) => `• ${g.title}: ${g.items.slice(0, 4).map((i) => `${i.name} (${i.level})`).join(', ')}`,
      ).join('\n'),
      linkLabel: 'View Technical Skills',
      linkHref: '#skills',
    };
  }

  if (/project|borewell|jalaganga|stratapulse|amrutam|hrone|hr|taskflow|work|backend/.test(q)) {
    const tokens = q.split(/\s+/).filter((t) => t.length > 2);
    const matched = PROJECTS.filter((p) =>
      tokens.some((t) =>
        `${p.title} ${p.subtitle} ${p.technologies.join(' ')}`.toLowerCase().includes(t),
      ),
    );
    const list = matched.length > 0 ? matched : PROJECTS.slice(0, 4);
    return {
      text: list.map((p) => `• ${p.title} (${p.status}): ${p.result}`).join('\n'),
      linkLabel: 'Explore Software Projects',
      linkHref: '#featured-projects',
    };
  }

  if (/figma|ui|ux|design|flowpay|bloomify|fitness|makeup/.test(q)) {
    return {
      text: `Figma UI/UX Design is Anil's supporting specialization, including the What if Design UI/UX Fellowship (April 2025) and clickable Figma prototypes for Bloomify, Fitness Mobile App, Makeup Kit, plus FlowPay.`,
      linkLabel: 'View Interface Design & Visual Thinking',
      linkHref: '#ui-ux-design',
    };
  }

  if (/cert|google cloud|nptel|education|b\.?tech|degree|diploma|college|fellowship/.test(q)) {
    const edu = EDUCATION.map((e) => `${e.degree} in ${e.field} (${e.period})`).join(' · ');
    const certs = CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(', ');
    return {
      text: `Education: ${edu}.\nCredentials listed: ${certs}.`,
      linkLabel: 'View Education & Credentials',
      linkHref: '#certifications',
    };
  }

  return {
    text: `I search verified portfolio records covering Banoth Anil Kumar's Vision Waves DBA Internship (Jun–Aug 2026), B.Tech CSE (May 2026), 6 Software & Database Projects, Technical Skills, and Figma Design work. Email ${PERSON.email} directly for additional details.`,
    linkLabel: 'Contact Anil',
    linkHref: '#contact',
  };
}

const SUGGESTED_PROMPTS = [
  'What did he do in his DBA internship?',
  'Summarize his software & DB projects',
  'What database & backend skills does he have?',
  'How can recruiters contact him?',
];

export function AskAboutMeWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'assistant',
      text: `Welcome to Portfolio Q&A. Search verified details on Banoth Anil Kumar's DBA internship, database & software projects, skills, or contact info.`,
    },
  ]);

  const submitQuery = (raw: string) => {
    const clean = sanitizeInput(raw);
    if (!clean) return;
    const reply = answerFromPortfolio(clean);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'assistant', ...reply },
    ]);
    setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Portfolio Q&A search"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#244B3C]/25 bg-[#244B3C] px-4 py-2.5 text-xs font-semibold text-[#F6F4EC] shadow-[0_12px_28px_-6px_rgba(36,75,60,0.4)] transition hover:bg-[#1B3B2F]"
        >
          <HelpCircle className="h-4 w-4 text-[#DDE8D9]" aria-hidden="true" />
          <span>Portfolio Q&amp;A</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="Portfolio Q&A local lookup"
          className="flex w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#244B3C]/20 bg-[#F6F4EC] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#244B3C]/12 bg-[#EFEDE2] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#DDE8D9] text-[#244B3C]">
                <Search className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-bold text-[#26332D]">Portfolio Q&amp;A</div>
                <div className="text-[10px] font-medium text-[#54635A]">
                  Local Search · Verified Portfolio Records
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Portfolio Q&A"
              className="rounded-full p-1.5 text-[#54635A] transition hover:bg-[#FFFEFA] hover:text-[#26332D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-64 space-y-2.5 overflow-y-auto p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === 'assistant'
                    ? 'border border-[#244B3C]/12 bg-[#FFFEFA] text-[#26332D]'
                    : 'ml-6 bg-[#244B3C] font-medium text-[#F6F4EC]'
                }`}
              >
                <div>{m.text}</div>
                {m.linkHref && m.linkLabel && (
                  <a
                    href={m.linkHref}
                    onClick={() => setOpen(false)}
                    className="mt-1.5 inline-block text-[11px] font-bold text-[#9E5532] underline underline-offset-2"
                  >
                    {m.linkLabel} →
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[#244B3C]/10 bg-[#EFEDE2]/60 px-3 py-2">
            {SUGGESTED_PROMPTS.slice(0, 2).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => submitQuery(p)}
                className="rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-2.5 py-1 text-[10px] font-semibold text-[#3D4E45] hover:border-[#244B3C]"
              >
                {p}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuery(input);
            }}
            className="flex items-center gap-2 border-t border-[#244B3C]/12 bg-[#FFFEFA] p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about DBA work, projects, skills..."
              aria-label="Search portfolio Q&A"
              className="min-w-0 flex-1 rounded-full border border-[#244B3C]/20 bg-[#F6F4EC] px-3.5 py-2 text-xs text-[#26332D] placeholder-[#68766D] focus:border-[#244B3C] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Submit search question"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#244B3C] text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
