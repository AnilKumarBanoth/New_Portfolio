import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StudioProvider, useStudio } from './context/StudioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  AboutSection,
  ContactSection,
  EducationSection,
  Footer,
  SkillsSection,
} from './components/ProfileSections';
import { ProjectsSection } from './components/ProjectsSection';
import { DbaExperienceSection } from './components/DbaExperienceSection';
import { LivingLandscape } from './components/LivingLandscape';
import { SectionTransition } from './components/animations';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { fetchUserRepos, type GitHubRepoSummary, type TelemetrySource } from './services/githubService';
import { GITHUB_FALLBACK_REPOS } from './data/githubCatalog';

const SqlTerminalModal = lazy(() =>
  import('./components/SqlTerminalModal').then((m) => ({ default: m.SqlTerminalModal })),
);
const CaseStudyDrawer = lazy(() =>
  import('./components/CaseStudyDrawer').then((m) => ({ default: m.CaseStudyDrawer })),
);
const RecruiterBriefModal = lazy(() =>
  import('./components/RecruiterBriefModal').then((m) => ({ default: m.RecruiterBriefModal })),
);
const AskAboutMeWidget = lazy(() =>
  import('./components/AskAboutMeWidget').then((m) => ({ default: m.AskAboutMeWidget })),
);

function HomePage() {
  const [repos, setRepos] = useState<GitHubRepoSummary[]>(GITHUB_FALLBACK_REPOS);
  const [source, setSource] = useState<TelemetrySource>('cache');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchUserRepos()
      .then((env) => {
        if (!active) return;
        if (env.data.length > 0) setRepos(env.data);
        setSource(env.source);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <SectionTransition variant="horizon-wave" />
      <AboutSection />
      <SectionTransition variant="light-beam" />
      <ProjectsSection repos={repos} source={source} loading={loading} />
      <SectionTransition variant="horizon-wave" />
      <SkillsSection />
      <SectionTransition variant="dark-to-light" label="Transitioning to Database Internship Timeline" />
      <DbaExperienceSection />
      <SectionTransition variant="dark-to-light" label="Academic & Credential Ledger" />
      <EducationSection />
      <SectionTransition variant="twilight-depth" />
      <ContactSection />
    </main>
  );
}

function AppShell() {
  const { recruiterMode } = useStudio();
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const jump = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
    };
    const rafId = window.requestAnimationFrame(jump);
    const timer = window.setTimeout(jump, 120);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
    };
  }, [location.pathname, location.hash]);

  return (
    <MotionConfig reducedMotion={recruiterMode ? 'always' : 'user'}>
      <div className="relative min-h-screen bg-transparent text-[#26332D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#244B3C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F6F4EC]"
        >
          Skip to main content
        </a>
        <LivingLandscape />
        <div className="relative z-10">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
          <Suspense fallback={null}>
            <AskAboutMeWidget />
            <SqlTerminalModal />
            <CaseStudyDrawer />
            <RecruiterBriefModal />
          </Suspense>
        </div>
      </div>
    </MotionConfig>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <StudioProvider>
        <AppShell />
      </StudioProvider>
    </BrowserRouter>
  );
}

export default App;
