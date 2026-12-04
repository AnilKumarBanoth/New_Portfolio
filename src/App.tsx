import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StudioProvider, useStudio } from './context/StudioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { QuickSnapshotStrip } from './components/QuickSnapshotStrip';
import { AboutSection, ContactSection, Footer, SkillsSection } from './components/ProfileSections';
import { DbaExperienceSection } from './components/DbaExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { GitHubLiveSection } from './components/GitHubLiveSection';
import { DesignShowcaseSection } from './components/DesignShowcaseSection';
import { AiWorkflowSection } from './components/AiWorkflowSection';
import { LivingLandscape } from './components/LivingLandscape';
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

  const publicRepoCount = repos.filter(
    (r) => !r.fork && !/blackcoffer|customer-data-analysis/i.test(r.name),
  ).length;

  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      <QuickSnapshotStrip repoCount={publicRepoCount} />
      <AboutSection />
      <DbaExperienceSection />
      <ProjectsSection />
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <GitHubLiveSection repos={repos} source={source} loading={loading} />
      </section>
      <DesignShowcaseSection />
      <SkillsSection />
      <AiWorkflowSection />
      <ContactSection />
    </main>
  );
}

function AppShell() {
  const { recruiterMode } = useStudio();

  return (
    <MotionConfig reducedMotion={recruiterMode ? 'always' : 'user'}>
      <div className="relative min-h-screen bg-transparent text-[#26332D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#244B3C] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#F6F4EC]"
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
