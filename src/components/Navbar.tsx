import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { PERSON } from '../data/profile';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('about');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Animated 3-layer ocean waves canvas behind navbar links
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    const height = 76;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let time = 0;

    const resize = () => {
      width = window.innerWidth;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const waves = [
      {
        amp: 6.5,
        freq: 0.0085,
        speed: 0.018,
        baseY: 46,
        phase: 0,
        color: 'rgba(165, 243, 252, 0.16)', // light-cyan
      },
      {
        amp: 5.0,
        freq: 0.0125,
        speed: -0.014,
        baseY: 54,
        phase: 2.1,
        color: 'rgba(125, 211, 252, 0.19)', // light-blue
      },
      {
        amp: 4.0,
        freq: 0.017,
        speed: 0.024,
        baseY: 61,
        phase: 4.2,
        color: 'rgba(255, 255, 255, 0.14)', // semi-transparent white crest
      },
    ];

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const w of waves) {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width; x += 12) {
          const y = w.baseY + Math.sin(x * w.freq + t * w.speed + w.phase) * w.amp;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = w.color;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawFrame(0);
      window.addEventListener('resize', resize, { passive: true });
      return () => window.removeEventListener('resize', resize);
    }

    const animate = () => {
      if (!document.hidden) {
        time += 1;
        drawFrame(time);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Active link highlight via IntersectionObserver
  useEffect(() => {
    if (location.pathname !== '/') return;
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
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
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] },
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

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    setActiveSectionId(id);

    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 h-[76px] border-b border-cyan-200/20 shadow-[0_8px_28px_rgba(7,30,61,0.28)] print:hidden"
      style={{
        background: 'linear-gradient(135deg, #071E3D 0%, #0E345A 52%, #154D74 100%)',
      }}
    >
      {/* Animated 3-layer Ocean Waves Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 rounded-lg px-1 py-1 text-white transition hover:text-cyan-200 focus-visible:outline-cyan-200"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-200/40 bg-white/10 font-mono text-sm font-bold text-cyan-100 backdrop-blur-xs">
            AK
          </span>
          <span className="font-serif text-[1.15rem] font-medium tracking-tight">
            {PERSON.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === '/' && activeSectionId === item.id;
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap rounded-md px-1 py-1.5 text-[0.95rem] font-semibold tracking-wide transition focus-visible:outline-cyan-200 ${
                  isActive
                    ? 'text-cyan-200 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-cyan-200'
                    : 'text-white hover:text-cyan-200'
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
            className="hidden h-10 items-center gap-2 rounded-full border border-cyan-200/50 bg-white/15 px-4 text-[0.88rem] font-semibold text-white backdrop-blur-xs transition hover:bg-cyan-200 hover:text-[#071E3D] focus-visible:outline-cyan-200 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-200/35 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-cyan-200 lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="relative z-20 border-t border-cyan-200/20 bg-[#082244]/98 px-4 py-4 shadow-xl backdrop-blur-md lg:hidden"
        >
          <nav className="grid grid-cols-2 gap-2.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === '/' && activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`flex min-h-[46px] items-center rounded-xl border px-3.5 text-[0.95rem] font-semibold transition ${
                    isActive
                      ? 'border-cyan-200 bg-cyan-200/20 text-cyan-100'
                      : 'border-white/15 bg-white/5 text-white hover:border-cyan-200/50 hover:text-cyan-200'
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
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-cyan-200 px-4 text-[0.95rem] font-bold text-[#071E3D]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}

      {/* Subtle Scroll Progress Line */}
      <div
        className="relative z-10 h-[2px] w-full origin-left bg-cyan-200/85 transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
