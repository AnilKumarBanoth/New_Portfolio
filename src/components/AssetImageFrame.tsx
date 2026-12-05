import { useState } from 'react';
import { FileImage } from 'lucide-react';
import { EXISTING_ASSET_PATHS } from '../data/assetManifest';

interface AssetImageFrameProps {
  src: string;
  alt: string;
  label: string;
  hint: string;
  className?: string;
}

/**
 * Renders verified project screenshots from `/assets/...`.
 * When a screenshot is pending upload, displays an honest labeled architectural note
 * rather than an empty box or fabricated UI.
 */
export function AssetImageFrame({
  src,
  alt,
  label,
  hint,
  className = 'h-48',
}: AssetImageFrameProps) {
  const [missing, setMissing] = useState(false);

  const isRenderableStaticImage =
    src.startsWith('/images/') ||
    (src.startsWith('/assets/') && EXISTING_ASSET_PATHS.has(src));

  if (missing || !isRenderableStaticImage) {
    return (
      <div
        className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2]/85 p-4 text-left ${className}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA] px-2.5 py-0.5 text-[0.82rem] font-semibold text-[#244B3C]">
            <FileImage className="h-3.5 w-3.5 text-[#C57C56]" aria-hidden="true" />
            <span>Illustration / Screenshot Pending</span>
          </span>
        </div>

        <div className="my-auto py-2">
          <p className="text-[0.96rem] font-bold text-[#26332D]">{label}</p>
          <p className="mt-1 text-[0.88rem] leading-relaxed text-[#54635A]">{alt}</p>
        </div>

        <p className="font-mono text-[0.82rem] text-[#54635A]" title={hint}>
          Tracked in docs/MISSING.md
        </p>
      </div>
    );
  }

  return (
    <figure
      className={`relative w-full overflow-hidden rounded-2xl border border-[#244B3C]/15 bg-[#EFEDE2] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setMissing(true)}
        className="h-full w-full object-cover object-center"
      />
      <figcaption className="absolute bottom-2.5 left-2.5 rounded-full border border-[#244B3C]/15 bg-[#FFFEFA]/92 px-3 py-1 text-[0.84rem] font-semibold text-[#26332D] shadow-sm backdrop-blur-sm">
        {label}
      </figcaption>
    </figure>
  );
}
