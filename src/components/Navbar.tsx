import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Download, Leaf, Menu, X } from 'lucide-react';
import { PERSON } from '../data/profile';

const NAV_ITEMS = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'DBA Experience', href: '/#dba-experience' },
  { label: 'Projects', href: '/#featured-projects' },
  { label: 'UI/UX Design', href: '/#ui-ux-design' },
  { label: 'Technical Skills', href: '/#skills' },
  { label: 'Contact', href: '/#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('home');
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const ids = NAV_ITEMS.map((item) => item.href.slice(2));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (location.pathname === '/' && href.startsWith('/#')) {
      const id = href.slice(2);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 print:hidden ${
        scrolled
          ? 'border-[#244B3C]/15 bg-[#F6F4EC]/95 shadow-[0_6px_24px_-8px_rgba(36,75,60,0.12)] backdrop-blur-md'
          : 'border-[#244B3C]/10 bg-[#F6F4EC]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleNavClick('/#home')}
          className="group flex shrink-0 items-center gap-2 text-[#26332D] transition hover:text-[#244B3C]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#244B3C]/20 bg-[#DDE8D9] text-[#244B3C] transition group-hover:bg-[#244B3C] group-hover:text-[#F6F4EC]">
            <Leaf className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-serif text-lg font-medium tracking-tight text-[#26332D]">
            {PERSON.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(2);
            const isActive = location.pathname === '/' && activeSectionId === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  if (location.pathname === '/') {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap py-1 text-xs font-semibold tracking-wide transition xl:text-sm xl:font-medium ${
                  isActive
                    ? 'text-[#244B3C] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-[#C57C56]'
                    : 'text-[#54635A] hover:text-[#244B3C]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={PERSON.links.cvPdf}
            download="Banoth_Anil_Kumar_CV.pdf"
            className="hidden h-9 items-center gap-2 rounded-full bg-[#244B3C] px-4 text-xs font-semibold tracking-wide text-[#F6F4EC] shadow-sm transition hover:bg-[#1B3B2F] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#244B3C]/15 bg-[#FFFEFA] text-[#26332D] transition hover:border-[#244B3C]/35 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#244B3C]/12 bg-[#F6F4EC]/98 px-4 py-4 shadow-lg backdrop-blur-md lg:hidden"
        >
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSectionId === item.href.slice(2);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault();
                      handleNavClick(item.href);
                    } else {
                      setMobileOpen(false);
                    }
                  }}
                  className={`flex min-h-[44px] items-center rounded-xl border px-3.5 text-sm font-medium transition ${
                    isActive
                      ? 'border-[#244B3C] bg-[#DDE8D9] text-[#244B3C]'
                      : 'border-[#244B3C]/12 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]/30'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-3">
            <a
              href={PERSON.links.cvPdf}
              download="Banoth_Anil_Kumar_CV.pdf"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#244B3C] px-4 text-sm font-semibold text-[#F6F4EC]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      )}

      <div
        className="h-[2px] w-full origin-left bg-[#C57C56]/80 transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
