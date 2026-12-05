import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Command,
  CornerDownLeft,
  Download,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { useStudio } from '../context/StudioContext';
import { executeTerminalCommand, getPortfolioDatabase, type SqlExecutionOutcome } from '../lib/sqliteEngine';
import { PERSON } from '../data/profile';
import { PROJECTS } from '../data/projects';

interface TranscriptEntry {
  id: string;
  input: string;
  outcome: SqlExecutionOutcome;
}

const EXAMPLE_QUERIES = [
  { label: 'SELECT * FROM db_ops_checks', cmd: 'SELECT * FROM db_ops_checks;' },
  { label: 'explain-bench (50k)', cmd: 'explain-bench' },
  { label: 'show tables', cmd: 'show tables' },
  { label: 'gh repos', cmd: 'gh repos' },
  { label: 'ssrf-test 169.254.169.254', cmd: 'ssrf-test http://169.254.169.254/latest/meta-data' },
  { label: 'whoami --verify', cmd: 'whoami --verify' },
];

export function SqlTerminalModal() {
  const navigate = useNavigate();
  const {
    terminalOpen,
    commandMode,
    setCommandMode,
    closeTerminal,
    initialSqlCommand,
    setActiveRole,
    openCaseStudy,
    openRecruiterBrief,
  } = useStudio();

  const [paletteQuery, setPaletteQuery] = useState('');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [entries, setEntries] = useState<TranscriptEntry[]>([]);
  const [dbReady, setDbReady] = useState(false);
  const [running, setRunning] = useState(false);

  const sqlInputRef = useRef<HTMLInputElement>(null);
  const paletteInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!terminalOpen) return;
    let cancelled = false;
    getPortfolioDatabase()
      .then(() => {
        if (!cancelled) setDbReady(true);
      })
      .catch(() => {
        if (!cancelled) setDbReady(false);
      });
    const timer = setTimeout(() => {
      if (commandMode === 'palette') {
        paletteInputRef.current?.focus();
      } else {
        sqlInputRef.current?.focus();
      }
    }, 40);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [terminalOpen, commandMode]);

  const runCommand = async (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    if (trimmed.toLowerCase() === 'clear') {
      setEntries([]);
      setInput('');
      setHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
      setHistoryIdx(-1);
      return;
    }

    setRunning(true);
    const outcome = await executeTerminalCommand(trimmed);
    setRunning(false);

    setEntries((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, input: trimmed, outcome },
    ]);
    setHistory((prev) => [trimmed, ...prev.slice(0, 39)]);
    setHistoryIdx(-1);
    setInput('');
  };

  useEffect(() => {
    if (terminalOpen && commandMode === 'sql' && initialSqlCommand) {
      runCommand(initialSqlCommand);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [terminalOpen, commandMode, initialSqlCommand]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const paletteActions = useMemo(() => {
    const jumpSection = (id: string) => {
      closeTerminal();
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
    };

    const items = [
      {
        id: 'sql-switch',
        group: 'Tools',
        title: 'Open SQLite Playground',
        hint: 'Execute read-only SELECT queries',
        action: () => setCommandMode('sql'),
      },
      {
        id: 'sec-explain-bench',
        group: 'Tools',
        title: 'Run Live 50k-Row SQLite Query Benchmark',
        hint: 'Compare unindexed scan vs. composite index',
        action: () => {
          setCommandMode('sql');
          runCommand('explain-bench');
        },
      },
      {
        id: 'cv-download',
        group: 'Quick Actions',
        title: 'Download CV (PDF)',
        hint: 'Banoth_Anil_Kumar_CV.pdf',
        action: () => {
          closeTerminal();
          const a = document.createElement('a');
          a.href = PERSON.links.cvPdf;
          a.download = 'Banoth_Anil_Kumar_CV.pdf';
          a.click();
        },
      },
      {
        id: 'share-brief',
        group: 'Quick Actions',
        title: 'Open Share Kit & Recruiter Brief',
        hint: 'Copy role summary & tailored link',
        action: () => {
          closeTerminal();
          openRecruiterBrief();
        },
      },
      {
        id: 'role-fullstack',
        group: 'Focus Track',
        title: 'Switch Focus → Software Engineering & Full-Stack',
        hint: 'Java, Spring Boot, React, Next.js',
        action: () => {
          setActiveRole('FULL-STACK');
          jumpSection('home');
        },
      },
      {
        id: 'role-dba',
        group: 'Focus Track',
        title: 'Switch Focus → Database Administration',
        hint: 'MySQL, InnoDB, ClickHouse, PostgreSQL',
        action: () => {
          setActiveRole('DBA');
          jumpSection('home');
        },
      },
      {
        id: 'role-design',
        group: 'Focus Track',
        title: 'Switch Focus → UI/UX & Interactive Design',
        hint: 'Figma, Storyline 360, React UI',
        action: () => {
          setActiveRole('DESIGN');
          jumpSection('home');
        },
      },
      {
        id: 'sec-projects',
        group: 'Sections',
        title: 'Go to Featured Projects',
        hint: '#projects',
        action: () => jumpSection('projects'),
      },
      {
        id: 'sec-skills',
        group: 'Sections',
        title: 'Go to Technical Skills & Design',
        hint: '#skills',
        action: () => jumpSection('skills'),
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        title: 'Go to Experience (Software Trainee — Database)',
        hint: '#experience',
        action: () => jumpSection('experience'),
      },
      {
        id: 'sec-education',
        group: 'Sections',
        title: 'Go to Education & Certificates',
        hint: '#education',
        action: () => jumpSection('education'),
      },
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'Go to About',
        hint: '#about',
        action: () => jumpSection('about'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: 'Go to Contact',
        hint: PERSON.email,
        action: () => jumpSection('contact'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Case Studies',
        title: p.title,
        hint: p.status,
        action: () => {
          closeTerminal();
          openCaseStudy(p);
        },
      })),
    ];

    const q = paletteQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [paletteQuery, closeTerminal, navigate, setCommandMode, setActiveRole, openCaseStudy, openRecruiterBrief]);

  if (!terminalOpen) return null;

  const handleSqlKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26332D]/55 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Command Menu and Interactive SQLite Playground"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeTerminal();
      }}
    >
      <div className="flex h-[84vh] max-h-[740px] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#244B3C]/25 bg-[#1D352B] text-[#F6F4EC] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#152820] px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-full border border-white/15 bg-[#1D352B] p-1">
              <button
                type="button"
                onClick={() => setCommandMode('palette')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.88rem] font-semibold transition ${commandMode === 'palette'
                  ? 'bg-[#DDE8D9] text-[#244B3C]'
                  : 'text-[#A8C5C7] hover:text-white'
                  }`}
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Command Menu</span>
              </button>
              <button
                type="button"
                onClick={() => setCommandMode('sql')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.88rem] font-semibold transition ${commandMode === 'sql'
                  ? 'bg-[#DDE8D9] text-[#244B3C]'
                  : 'text-[#A8C5C7] hover:text-white'
                  }`}
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>SQLite Playground</span>
              </button>
            </div>

            <span className="inline-flex items-center gap-1 rounded-full border border-[#879F83]/40 bg-[#244B3C] px-2.5 py-0.5 font-mono text-[0.82rem] text-[#DDE8D9]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dbReady ? 'SQLite WASM · Read-Only' : 'Initializing SQLite…'}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={closeTerminal}
            className="rounded-full border border-white/15 p-1.5 text-[#A8C5C7] transition hover:border-white/40 hover:text-white"
            aria-label="Close SQL Terminal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {commandMode === 'palette' ? (
          <div className="flex flex-1 flex-col overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/10 bg-[#182C24] px-4 py-3">
              <Search className="h-4 w-4 text-[#DDE8D9]" aria-hidden="true" />
              <input
                ref={paletteInputRef}
                type="text"
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && paletteActions[0]) {
                    e.preventDefault();
                    paletteActions[0].action();
                  }
                }}
                placeholder="Jump to section, case study, or launch SQLite Playground..."
                className="flex-1 bg-transparent text-[0.95rem] text-white placeholder-[#879F83] focus:outline-none"
                aria-label="Command menu search"
              />
              <span className="font-mono text-[0.82rem] text-[#A8C5C7]">ESC to close</span>
            </div>

            <div className="flex-1 space-y-1.5 overflow-y-auto p-4">
              {paletteActions.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={act.action}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-left transition hover:border-[#A8C5C7]/50 hover:bg-white/[0.09]"
                >
                  <div>
                    <div className="text-[0.8rem] font-bold uppercase tracking-wider text-[#F4B490]">
                      {act.group}
                    </div>
                    <div className="mt-0.5 text-[0.98rem] font-semibold text-[#F6F4EC]">{act.title}</div>
                  </div>
                  <div className="flex items-center gap-2 text-[0.88rem] text-[#A8C5C7]">
                    <span className="hidden sm:inline">{act.hint}</span>
                    {act.id === 'cv-download' ? (
                      <Download className="h-4 w-4 text-[#DDE8D9]" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-[#DDE8D9]" aria-hidden="true" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 bg-[#182C24] px-4 py-2.5">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-[0.85rem] text-[#A8C5C7]">
                <Sparkles className="h-3.5 w-3.5 text-[#F4B490]" aria-hidden="true" />
                <span>Examples:</span>
              </span>
              {EXAMPLE_QUERIES.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => runCommand(q.cmd)}
                  className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[0.84rem] text-[#F6F4EC] transition hover:border-[#DDE8D9]/60 hover:bg-[#DDE8D9]/15"
                >
                  {q.label}
                </button>
              ))}
            </div>

            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto p-4 font-mono text-[0.9rem] leading-relaxed"
            >
              {entries.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[#DDE8D9]">
                  <p className="font-semibold text-[#F6F4EC]">
                    SQLite Playground — Sample Demonstration &amp; Verified Portfolio Tables
                  </p>
                  <p className="mt-1 text-[#A8C5C7]">
                    Type <span className="text-white">help</span>,{' '}
                    <span className="text-white">show tables</span>, or run{' '}
                    <span className="text-white">SELECT</span> queries.
                  </p>
                </div>
              )}

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-2">
                  <div className="flex items-center gap-2 text-[#DDE8D9]">
                    <span className="text-[#C57C56]">sql&gt;</span>
                    <span className="break-all text-white">{entry.input}</span>
                  </div>

                  {!entry.outcome.ok ? (
                    <div className="ml-5 rounded-xl border border-[#C57C56]/50 bg-[#C57C56]/15 p-3 text-[#F5D0B8]">
                      {entry.outcome.message}
                    </div>
                  ) : entry.outcome.columns && entry.outcome.columns.length > 0 ? (
                    <div className="ml-5 space-y-1.5">
                      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#13251E]">
                        <table className="w-full border-collapse text-left text-[0.85rem]">
                          <thead>
                            <tr className="border-b border-white/10 bg-white/[0.05] text-[#DDE8D9]">
                              {entry.outcome.columns.map((col) => (
                                <th key={col} className="whitespace-nowrap px-3 py-2 font-semibold">
                                  {col}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {entry.outcome.rows?.slice(0, 50).map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="border-b border-white/5 text-[#F6F4EC] last:border-b-0 hover:bg-white/[0.04]"
                              >
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="max-w-[280px] truncate px-3 py-1.5">
                                    {cell === null ? (
                                      <span className="text-[#879F83]">NULL</span>
                                    ) : (
                                      String(cell)
                                    )}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="text-[0.84rem] text-[#A8C5C7]">
                        {entry.outcome.rows?.length ?? 0} row(s) returned in{' '}
                        {entry.outcome.elapsedMs} ms
                      </div>
                    </div>
                  ) : (
                    <pre className="ml-5 whitespace-pre-wrap rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[#DDE8D9]">
                      {entry.outcome.message}
                    </pre>
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 bg-[#152820] px-4 py-3">
              <span className="font-mono text-[0.9rem] font-semibold text-[#F4B490]">sqlite&gt;</span>
              <input
                ref={sqlInputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleSqlKeyDown}
                placeholder="Type SQL (e.g. SELECT * FROM projects;) or 'help'"
                className="flex-1 bg-transparent font-mono text-[0.9rem] text-white placeholder-[#879F83] focus:outline-none"
                aria-label="SQL command input"
              />
              <button
                type="button"
                disabled={running || !input.trim()}
                onClick={() => runCommand(input)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#DDE8D9] px-4 py-2 font-mono text-[0.88rem] font-semibold text-[#244B3C] transition hover:bg-white disabled:opacity-40"
              >
                <Play className="h-3 w-3" aria-hidden="true" />
                <span>Run</span>
                <CornerDownLeft className="h-3 w-3 opacity-70" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
