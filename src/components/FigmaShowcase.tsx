import { useState } from 'react';
import { CheckCircle2, ExternalLink, Eye, Layers } from 'lucide-react';
import { FigmaIcon } from './BrandIcons';
import { FIGMA_PROJECTS, type FigmaProjectItem } from '../data/figmaShowcase';
import { EXISTING_ASSET_PATHS } from '../data/assetManifest';
import { useStudio } from '../context/StudioContext';

const PREVIEW_IMAGE_FALLBACK: Record<string, string> = {
  flowpay: '/images/topics/figma-flowpay.jpg',
  bloomify: '/images/topics/figma-bloomify.jpg',
  'fitness-app': '/images/topics/figma-fitness.jpg',
  'makeup-kit': '/images/topics/figma-makeup.jpg',
};

export function FigmaShowcase() {
  const { markExplored } = useStudio();
  const [selectedId, setSelectedId] = useState(FIGMA_PROJECTS[1].id);
  const [embedOpen, setEmbedOpen] = useState(false);

  const active = FIGMA_PROJECTS.find((p) => p.id === selectedId) ?? FIGMA_PROJECTS[0];
  const hasRealExport = EXISTING_ASSET_PATHS.has(active.afterAssetPath);
  const previewSrc = hasRealExport
    ? active.afterAssetPath
    : PREVIEW_IMAGE_FALLBACK[active.id];

  const handleSelect = (item: FigmaProjectItem) => {
    setSelectedId(item.id);
    setEmbedOpen(false);
    markExplored('figma-prototype');
  };

  const embedUrl = active.figmaPrototypeUrl
    ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(active.figmaPrototypeUrl)}`
    : null;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-2.5 lg:col-span-4">
        {FIGMA_PROJECTS.map((item) => {
          const isSelected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-[#244B3C] bg-[#244B3C] text-[#F6F4EC] shadow-md'
                  : 'border-[#244B3C]/12 bg-[#FFFEFA] text-[#26332D] hover:border-[#244B3C]/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    isSelected ? 'text-[#DDE8D9]' : 'text-[#9E5532]'
                  }`}
                >
                  {item.domain}
                </span>
                <span
                  className={`font-mono text-[10px] ${
                    isSelected ? 'text-[#A8C5C7]' : 'text-[#54635A]'
                  }`}
                >
                  {item.date}
                </span>
              </div>
              <div className="mt-1.5 text-sm font-bold">{item.title}</div>
              <div className="mt-2.5 flex items-center gap-1.5">
                {item.paletteTokens.map((hex) => (
                  <span
                    key={hex}
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
                {item.figmaPrototypeUrl && (
                  <span
                    className={`ml-auto text-[10px] font-semibold ${
                      isSelected ? 'text-[#DDE8D9]' : 'text-[#244B3C]'
                    }`}
                  >
                    Live Figma Link
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="landscape-card rounded-3xl p-6 lg:col-span-8">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#244B3C]/12 pb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#9E5532]">
              {active.domain} · {active.date}
            </span>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#26332D]">
              {active.title}
            </h3>
          </div>

          {active.figmaPrototypeUrl && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmbedOpen((p) => !p);
                  markExplored('figma-prototype');
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#DDE8D9] px-3.5 py-1.5 text-xs font-semibold text-[#244B3C] transition hover:bg-[#244B3C] hover:text-[#F6F4EC]"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{embedOpen ? 'Hide Figma Embed' : 'Preview Figma Embed'}</span>
              </button>
              <a
                href={active.figmaPrototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#244B3C]/20 bg-[#FFFEFA] px-3.5 py-1.5 text-xs font-semibold text-[#26332D] transition hover:border-[#244B3C]"
              >
                <FigmaIcon className="h-3.5 w-3.5 text-[#9E5532]" />
                <span>Open in Figma</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Design Process Strip: Problem -> Wireframe -> Visual Design -> Prototype */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { step: '01 · Problem', text: 'Friction & flow audit' },
            { step: '02 · Wireframe', text: 'Low-fi layout structure' },
            { step: '03 · Visual Design', text: 'Tokens & contrast' },
            { step: '04 · Prototype', text: active.figmaPrototypeUrl ? 'Interactive Figma flow' : 'Design system spec' },
          ].map((stage) => (
            <div
              key={stage.step}
              className="rounded-xl border border-[#244B3C]/10 bg-[#EFEDE2]/80 px-3 py-2"
            >
              <div className="font-mono text-[10px] font-bold text-[#244B3C]">{stage.step}</div>
              <div className="mt-0.5 text-[11px] text-[#54635A]">{stage.text}</div>
            </div>
          ))}
        </div>

        {embedOpen && embedUrl ? (
          <div className="mt-4 overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2]">
            <div className="flex items-center justify-between border-b border-[#244B3C]/12 px-4 py-2 text-xs text-[#54635A]">
              <span className="font-semibold text-[#26332D]">Interactive Figma Prototype Embed</span>
              <a
                href={active.figmaPrototypeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#9E5532] hover:underline"
              >
                Open full screen ↗
              </a>
            </div>
            <iframe
              title={`Figma prototype: ${active.title}`}
              src={embedUrl}
              className="h-[420px] w-full border-0"
              allowFullScreen
            />
          </div>
        ) : previewSrc ? (
          <figure className="relative mt-4 overflow-hidden rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]">
            <img
              src={previewSrc}
              alt={active.imageAlt}
              loading="lazy"
              className="h-56 w-full object-cover object-center sm:h-64"
            />
            <figcaption className="border-t border-[#244B3C]/10 bg-[#FFFEFA]/95 px-4 py-2 text-[11px] text-[#54635A]">
              {hasRealExport
                ? 'Exported Figma screen frame'
                : 'Conceptual screen preview — click Preview Figma Embed or Open in Figma for the interactive prototype (raw exports tracked in docs/MISSING.md).'}
            </figcaption>
          </figure>
        ) : null}

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/65 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#9E5532]">
              Design Objective &amp; Problem
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#3D4E45]">{active.problem}</p>
            <p className="mt-2 border-t border-[#244B3C]/10 pt-2 text-[11px] text-[#54635A]">
              <strong className="text-[#244B3C]">Design Approach:</strong> {active.researchNotes}
            </p>
          </div>
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#EFEDE2]/65 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#244B3C]">
              Wireframe → Visual Design
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-[#3D4E45]">{active.wireframeNotes}</p>
            <p className="mt-2 border-t border-[#244B3C]/10 pt-2 text-[11px] text-[#54635A]">
              <strong className="text-[#244B3C]">Visual System:</strong> {active.finalUiNotes}
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#244B3C]">
              Core Requirements
            </h4>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3D4E45]">
              {active.userRequirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#244B3C]"
                    aria-hidden="true"
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#244B3C]/12 bg-[#FFFEFA] p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#9E5532]">
              Design Decisions
            </h4>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#3D4E45]">
              {active.designDecisions.map((dec) => (
                <li key={dec} className="flex items-start gap-2">
                  <Layers
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C57C56]"
                    aria-hidden="true"
                  />
                  <span>{dec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 rounded-2xl border border-[#244B3C]/20 bg-[#DDE8D9]/55 px-4 py-3 text-xs text-[#26332D]">
          <strong className="text-[#244B3C]">Outcome:</strong> {active.outcome}
        </div>
      </div>
    </div>
  );
}
