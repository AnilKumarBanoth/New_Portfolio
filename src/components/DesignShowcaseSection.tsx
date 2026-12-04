import { Palette } from 'lucide-react';
import { DesignBeforeAfterSlider } from './DesignBeforeAfterSlider';
import { FigmaShowcase } from './FigmaShowcase';

export function DesignShowcaseSection() {
  return (
    <section id="ui-ux-design" className="border-t border-[#244B3C]/12 bg-transparent py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="landscape-card flex flex-wrap items-end justify-between gap-4 rounded-3xl p-6 sm:p-8">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#9E5532]">
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Supporting Specialization · Figma</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-normal tracking-tight text-[#26332D] sm:text-5xl">
              Interface Design &amp; Visual Thinking
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#54635A] sm:text-base">
              Verified Figma prototypes and interface structures pairing clear visual hierarchy
              with responsive product flows—supporting my core engineering work.
            </p>
          </div>
          <span className="rounded-full border border-[#244B3C]/15 bg-[#DDE8D9] px-3.5 py-1 text-xs font-semibold text-[#244B3C]">
            UI/UX Fellowship · What if Design (Apr 2025)
          </span>
        </div>

        <FigmaShowcase />
        <DesignBeforeAfterSlider />
      </div>
    </section>
  );
}
