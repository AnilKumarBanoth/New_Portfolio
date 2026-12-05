import { Link } from 'react-router-dom';
import { ArrowLeft, Database } from 'lucide-react';
import { useStudio } from '../context/StudioContext';

export function NotFoundPage() {
  const { openTerminal } = useStudio();

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <div className="landscape-card rounded-3xl p-8 sm:p-10">
        <p className="text-[0.88rem] font-bold uppercase tracking-[0.18em] text-[#9E5532]">
          Page Not Found · 404
        </p>
        <h1 className="mt-3 font-display text-4xl font-normal text-[#26332D] sm:text-5xl">
          This path leads off the trail
        </h1>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-[#54635A]">
          The requested page does not exist. Return to the main portfolio or explore the in-browser
          SQLite database lab.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#244B3C] px-6 py-2.5 text-[0.95rem] font-semibold text-[#F6F4EC] transition hover:bg-[#1B3B2F]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>

          <button
            type="button"
            onClick={() => openTerminal('show tables')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-5 py-2.5 text-[0.92rem] font-semibold text-[#244B3C] transition hover:border-[#244B3C]"
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            <span>Open SQLite Lab</span>
          </button>
        </div>
      </div>
    </main>
  );
}
