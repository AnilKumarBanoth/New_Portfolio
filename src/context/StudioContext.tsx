import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { RoleKey } from '../data/profile';
import type { ProjectCaseStudy } from '../data/projects';

export type DiscoveryMilestone =
  | 'role-switch'
  | 'sql-terminal'
  | 'command-palette'
  | 'dba-runbook'
  | 'case-study'
  | 'figma-prototype';

export type PortfolioTheme = 'light';

export const TOTAL_MILESTONES = 6;

export type CommandCenterMode = 'palette' | 'sql';

const QUERY_TO_ROLE: Record<string, RoleKey> = {
  dba: 'DBA',
  fullstack: 'FULL-STACK',
  'full-stack': 'FULL-STACK',
  design: 'DESIGN',
  security: 'DBA',
};

export const ROLE_TO_QUERY: Record<RoleKey, 'dba' | 'fullstack' | 'design'> = {
  DBA: 'dba',
  'FULL-STACK': 'fullstack',
  DESIGN: 'design',
};

function readRoleFromLocation(): RoleKey {
  if (typeof window === 'undefined') return 'FULL-STACK';
  const param = new URLSearchParams(window.location.search).get('role')?.toLowerCase().trim();
  return (param && QUERY_TO_ROLE[param]) || 'FULL-STACK';
}

function syncRoleToUrl(role: RoleKey) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  url.searchParams.set('role', ROLE_TO_QUERY[role]);
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
}

interface StudioContextValue {
  activeRole: RoleKey;
  setActiveRole: (role: RoleKey) => void;
  terminalOpen: boolean;
  commandMode: CommandCenterMode;
  setCommandMode: (mode: CommandCenterMode) => void;
  initialSqlCommand: string | null;
  openTerminal: (command?: string) => void;
  openCommandPalette: () => void;
  closeTerminal: () => void;
  activeCaseStudy: ProjectCaseStudy | null;
  openCaseStudy: (project: ProjectCaseStudy) => void;
  closeCaseStudy: () => void;
  explored: DiscoveryMilestone[];
  markExplored: (milestone: DiscoveryMilestone) => void;
  briefOpen: boolean;
  openRecruiterBrief: () => void;
  closeRecruiterBrief: () => void;
  theme: PortfolioTheme;
  recruiterMode: boolean;
  toggleRecruiterMode: () => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [activeRole, setActiveRoleState] = useState<RoleKey>(() => readRoleFromLocation());
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [commandMode, setCommandMode] = useState<CommandCenterMode>('sql');
  const [initialSqlCommand, setInitialSqlCommand] = useState<string | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [explored, setExplored] = useState<DiscoveryMilestone[]>([]);
  const [briefOpen, setBriefOpen] = useState(false);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterMode((prev) => !prev);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.recruiter = String(recruiterMode);
  }, [recruiterMode]);

  useEffect(() => {
    document.documentElement.dataset.theme = 'light';
  }, []);

  useEffect(() => {
    document.documentElement.dataset.role = activeRole.toLowerCase();
  }, [activeRole]);

  const markExplored = useCallback((milestone: DiscoveryMilestone) => {
    setExplored((prev) => (prev.includes(milestone) ? prev : [...prev, milestone]));
  }, []);

  const setActiveRole = useCallback(
    (role: RoleKey) => {
      setActiveRoleState(role);
      syncRoleToUrl(role);
      markExplored('role-switch');
    },
    [markExplored],
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveRoleState(readRoleFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openRecruiterBrief = useCallback(() => {
    setBriefOpen(true);
  }, []);

  const closeRecruiterBrief = useCallback(() => {
    setBriefOpen(false);
  }, []);

  const openTerminal = useCallback(
    (command?: string) => {
      setCommandMode('sql');
      setInitialSqlCommand(command ?? null);
      setTerminalOpen(true);
      markExplored('sql-terminal');
    },
    [markExplored],
  );

  const openCommandPalette = useCallback(() => {
    setCommandMode('palette');
    setInitialSqlCommand(null);
    setTerminalOpen(true);
    markExplored('command-palette');
  }, [markExplored]);

  const closeTerminal = useCallback(() => {
    setTerminalOpen(false);
    setInitialSqlCommand(null);
  }, []);

  const openCaseStudy = useCallback(
    (project: ProjectCaseStudy) => {
      setActiveCaseStudy(project);
      markExplored('case-study');
    },
    [markExplored],
  );

  const closeCaseStudy = useCallback(() => {
    setActiveCaseStudy(null);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandMode('palette');
        setTerminalOpen((prev) => {
          const next = !prev;
          if (next) markExplored('command-palette');
          return next;
        });
        return;
      }

      if (e.key === 'Escape') {
        setTerminalOpen(false);
        setActiveCaseStudy(null);
        setBriefOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [markExplored]);

  return (
    <StudioContext.Provider
      value={{
        activeRole,
        setActiveRole,
        terminalOpen,
        commandMode,
        setCommandMode,
        initialSqlCommand,
        openTerminal,
        openCommandPalette,
        closeTerminal,
        activeCaseStudy,
        openCaseStudy,
        closeCaseStudy,
        explored,
        markExplored,
        briefOpen,
        openRecruiterBrief,
        closeRecruiterBrief,
        theme: 'light',
        recruiterMode,
        toggleRecruiterMode,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used inside StudioProvider');
  return ctx;
}
