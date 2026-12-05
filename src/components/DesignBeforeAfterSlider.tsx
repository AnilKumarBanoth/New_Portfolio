import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { FIGMA_PROJECTS } from '../data/figmaShowcase';
import { EXISTING_ASSET_PATHS } from '../data/assetManifest';

/**
 * Accessible keyboard & pointer Before/After comparison slider for UI/UX flows.
 * Uses real exported frames from `/assets/design/` when available, or clean
 * structured Wireframe vs. Final Design architectural cards.
 */
export function DesignBeforeAfterSlider() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const item = FIGMA_PROJECTS[selectedIdx];

  const hasAfterImg =
    item.afterAssetPath.startsWith('/images/') || EXISTING_ASSET_PATHS.has(item.afterAssetPath);
  const hasBeforeImg =
    item.beforeAssetPath.startsWith('/images/') || EXISTING_ASSET_PATHS.has(item.beforeAssetPath);

  return (
    <div className="landscape-card rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#244B3C]/12 pb-4">
        <div>
          <div className="flex items-center gap-2 text-[0.86rem] font-bold uppercase tracking-wider text-[#9E5532]">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Wireframe → Visual Design Comparison</span>
          </div>
          <h3 className="mt-1 font-serif text-xl font-medium text-[#26332D] sm:text-2xl">
            Structural Wireframe vs. Final UI Architecture
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select design case comparison">
          {FIGMA_PROJECTS.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-full border px-3.5 py-1.5 text-[0.86rem] font-semibold transition ${
                selectedIdx === idx
                  ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC]'
                  : 'border-[#244B3C]/18 bg-[#FFFEFA] text-[#3D4E45] hover:border-[#244B3C]'
              }`}
            >
              {proj.title.split('—')[0].trim()}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#DDE8D9]/45 sm:h-72">
          {/* Base Layer: AFTER */}
          <div className="absolute inset-0 flex flex-col justify-between bg-[#DDE8D9]/55 p-4 sm:p-5">
            <div className="flex items-center justify-end">
              <span className="rounded-full border border-[#244B3C]/25 bg-[#244B3C] px-3 py-0.5 text-[0.8rem] font-semibold uppercase tracking-wider text-[#F6F4EC]">
                After · Visual Design
              </span>
            </div>

            {hasAfterImg ? (
              <img
                src={item.afterAssetPath}
                alt={`${item.title} final visual design`}
                loading="lazy"
                className="mt-2 h-48 w-full rounded-xl object-cover object-center sm:h-52"
              />
            ) : (
              <div className="flex flex-1 items-center justify-end pr-3 sm:pr-8">
                <div className="max-w-xs rounded-2xl border border-[#244B3C]/20 bg-[#FFFEFA] p-4 text-right shadow-sm">
                  <div className="text-[0.8rem] font-bold uppercase tracking-wider text-[#244B3C]">
                    Final Visual System
                  </div>
                  <div className="mt-1 text-[0.95rem] font-bold text-[#26332D]">
                    {item.title.split('—')[0].trim()}
                  </div>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[#3D4E45]">
                    {item.afterSummary}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Clipped Overlay Layer: BEFORE */}
          <div
            className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-[#EFEDE2] p-4 sm:p-5"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            aria-hidden="true"
          >
            <div className="flex items-center justify-start">
              <span className="rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-3 py-0.5 text-[0.8rem] font-semibold uppercase tracking-wider text-[#54635A]">
                Before · Wireframe
              </span>
            </div>

            {hasBeforeImg ? (
              <img
                src={item.beforeAssetPath}
                alt={`${item.title} early wireframe`}
                loading="lazy"
                className="mt-2 h-48 w-full rounded-xl object-cover object-center sm:h-52"
              />
            ) : (
              <div className="flex flex-1 items-center justify-start pl-3 sm:pl-8">
                <div className="max-w-xs rounded-2xl border border-dashed border-[#244B3C]/30 bg-[#FFFEFA] p-4 text-left">
                  <div className="text-[0.8rem] font-bold uppercase tracking-wider text-[#9E5532]">
                    Early Wireframe Structure
                  </div>
                  <div className="mt-1 text-[0.95rem] font-bold text-[#26332D]">
                    {item.title.split('—')[0].trim()}
                  </div>
                  <p className="mt-1.5 text-[0.86rem] leading-relaxed text-[#54635A]">
                    {item.beforeSummary}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Vertical Split Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#244B3C]"
            style={{ left: `${splitPercent}%` }}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#244B3C] bg-[#FFFEFA] font-mono text-[0.85rem] font-bold text-[#244B3C] shadow-md">
              ⇄
            </span>
          </div>
        </div>

        {/* Accessible Range Scrubber */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label
            htmlFor="before-after-range"
            className="shrink-0 text-[0.88rem] font-semibold text-[#3D4E45]"
          >
            Compare Wireframe / Final UI:
          </label>
          <input
            id="before-after-range"
            type="range"
            min={5}
            max={95}
            value={splitPercent}
            onChange={(e) => setSplitPercent(Number(e.target.value))}
            className="h-2 flex-1 cursor-pointer accent-[#244B3C]"
            aria-label="Compare before wireframe and after visual design"
          />
          <span className="w-12 text-right font-mono text-[0.88rem] font-semibold text-[#26332D]">
            {splitPercent}%
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/80 p-3.5 text-[0.88rem]">
            <span className="text-[0.8rem] font-bold uppercase tracking-wider text-[#9E5532]">
              Before (Early Structure)
            </span>
            <p className="mt-1 leading-relaxed text-[#54635A]">{item.beforeSummary}</p>
          </div>
          <div className="rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/60 p-3.5 text-[0.88rem]">
            <span className="text-[0.8rem] font-bold uppercase tracking-wider text-[#244B3C]">
              After (Figma Design Flow)
            </span>
            <p className="mt-1 leading-relaxed text-[#26332D]">{item.afterSummary}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
