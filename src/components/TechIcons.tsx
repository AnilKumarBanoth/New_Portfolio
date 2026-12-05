// Official brand/technology vector marks (Simple Icons / Devicon paths) rendered inline for zero-latency loading.

export type TechIconKey =
  | 'mysql'
  | 'postgresql'
  | 'mongodb'
  | 'redis'
  | 'clickhouse'
  | 'database'
  | 'java'
  | 'spring'
  | 'nodejs'
  | 'python'
  | 'react'
  | 'typescript'
  | 'javascript'
  | 'nextjs'
  | 'angular'
  | 'tailwind'
  | 'html5'
  | 'docker'
  | 'kubernetes'
  | 'linux'
  | 'jenkins'
  | 'git'
  | 'cloud'
  | 'figma'
  | 'storyline'
  | 'terminal';

export function TechIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: TechIconKey;
  className?: string;
}) {
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#244B3C]/15 bg-gradient-to-b from-[#FFFFFF] to-[#EAEFE9] shadow-[0_4px_10px_-3px_rgba(36,75,60,0.18),inset_0_1px_0_rgba(255,255,255,0.95)]">
      <TechSvgGlyph name={name} className={className} />
    </span>
  );
}

function TechSvgGlyph({
  name,
  className = 'h-4 w-4',
}: {
  name: TechIconKey;
  className?: string;
}) {
  switch (name) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.5" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path d="M6.5 11.2h5.8v1.6H10.2V19H8.4v-6.2H6.5v-1.6zm7 1.3c0-1 .8-1.5 2.4-1.5 1 0 1.8.2 2.4.5v1.6c-.6-.4-1.4-.6-2.1-.6-.7 0-1 .2-1 .6 0 .4.4.6 1.4.9 1.4.4 2.1 1 2.1 2.1 0 1.3-1 2.1-2.7 2.1-1.1 0-2-.2-2.6-.6v-1.6c.7.5 1.6.7 2.4.7.8 0 1.2-.2 1.2-.6 0-.4-.3-.6-1.3-.9-1.5-.4-2.2-1-2.2-2.2z" fill="#FFF" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path d="M10.4 17.3c0 1.3-.8 2-2.1 2-.9 0-1.5-.4-1.9-1l1.1-.7c.2.4.4.6.8.6.4 0 .6-.2.6-.8v-4.2h1.5v4.1zm2.2.8c.5.7 1.2 1.2 2.4 1.2 1.1 0 1.8-.6 1.8-1.5 0-1-.7-1.4-1.8-1.9l-.6-.3c-.6-.3-.9-.5-.9-.9 0-.4.3-.7.8-.7.5 0 .8.2 1.1.7l1-.7c-.5-.8-1.1-1.1-2.1-1.1-1.2 0-2 .8-2 1.8 0 1 .6 1.4 1.7 1.9l.6.3c.7.3 1 .5 1 1 0 .4-.4.7-1 .7-.7 0-1.1-.3-1.4-.9l-1.1.6z" fill="#111827" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111827" stroke="#E2E8F0" strokeWidth="1.2" />
          <path d="M8.5 16V8l7.8 9.8M15.5 8v5.2" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'angular':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2L3 5.2l1.4 12L12 22l7.6-4.8L21 5.2 12 2z" fill="#DD0031" />
          <path d="M12 5.2L7 16.5h1.9l1-2.5h4.2l1 2.5H17L12 5.2zm0 3.7l1.4 3.5h-2.8L12 8.9z" fill="#FFF" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-.67 2.17-1 3.5-.8.76.12 1.3.67 1.9 1.28.98.99 2.11 2.14 4.6 2.14 2.67 0 4.33-1.33 5-4-1 .67-2.17 1-3.5.8-.76-.12-1.3-.67-1.9-1.28C15.62 7.15 14.49 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-.67 2.17-1 3.5-.8.76.12 1.3.67 1.9 1.28.98.99 2.11 2.14 4.6 2.14 2.67 0 4.33-1.33 5-4-1 .67-2.17 1-3.5.8-.76-.12-1.3-.67-1.9-1.28C10.62 13.15 9.49 12 7 12z" fill="#38BDF8" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4z" fill="#E34F26" />
          <path d="M8 7.5h8l-.3 2.5h-5l.2 2h4.6l-.5 5-3 .9-3-.9-.2-2h2l.1 1 1.1.3 1.1-.3.2-2H9l-.6-6.5z" fill="#FFF" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z" fill="#5FA04E" />
          <path d="M12 6.8l4.5 2.6v5.2L12 17.2l-4.5-2.6V9.4L12 6.8z" fill="#0C0E12" opacity="0.25" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F89820" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M7 15h8a3 3 0 003-3v-1H7v4z" />
          <path d="M18 11h1.5a1.5 1.5 0 010 3H18M5 19h13M10 4c0 1.5 2 2 2 3.5M14 4c0 1.5 1.5 2 1.5 3.5" strokeLinecap="round" />
        </svg>
      );
    case 'spring':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M20.5 4.5C14 4.5 5 8 5 16c0 2.5 1.5 4.2 3.5 4.5 6 1 12-5 12-16z" fill="#6DB33F" />
          <path d="M7 18c3-3 6.5-5.5 10.5-7" stroke="#0C0E12" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 3c-3 0-3 1.4-3 2.8v2.2h6v1H7.5C5.2 9 4 10.5 4 13s1.2 4 3.5 4H9v-2c0-1.5 1.2-2.8 2.8-2.8h4.4c1.3 0 2.3-1 2.3-2.3V5.8C18.5 4.1 17 3 12 3z" fill="#3776AB" />
          <path d="M12 21c3 0 3-1.4 3-2.8V16H9v-1h7.5c2.3 0 3.5-1.5 3.5-4s-1.2-4-3.5-4H15v2c0 1.5-1.2 2.8-2.8 2.8H7.8C6.5 11.8 5.5 12.8 5.5 14.1v4.1C5.5 19.9 7 21 12 21z" fill="#FFD43B" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#00758F" strokeWidth="1.8" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" stroke="#F29111" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.7" className={className} aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7" ry="3" fill="#336791" fillOpacity="0.2" />
          <path d="M5 7v9c0 2 3.1 3.5 7 3.5s7-1.5 7-3.5V7" />
          <path d="M9.5 12.5L12 15l2.5-2.5" stroke="#60A5FA" strokeLinecap="round" />
        </svg>
      );
    case 'clickhouse':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="3" y="4" width="2.5" height="16" rx="1" fill="#FFCC00" />
          <rect x="7.5" y="4" width="2.5" height="16" rx="1" fill="#FFCC00" />
          <rect x="12" y="4" width="2.5" height="16" rx="1" fill="#FFCC00" />
          <rect x="16.5" y="4" width="2.5" height="12" rx="1" fill="#FFCC00" />
          <rect x="16.5" y="17.5" width="2.5" height="2.5" rx="0.5" fill="#EF4444" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 2.5C9.2 6.2 7.5 9.8 7.5 13.5c0 3.2 1.8 5.6 4.1 6.7l.4 1.3.4-1.3c2.3-1.1 4.1-3.5 4.1-6.7 0-3.7-1.7-7.3-4.5-11z" fill="#47A248" />
          <path d="M12 5v15" stroke="#0C0E12" strokeWidth="1.2" opacity="0.45" />
        </svg>
      );
    case 'redis':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z" fill="#DC382D" />
          <path d="M4 12l8 3.5 8-3.5M4 16.5l8 3.5 8-3.5" stroke="#DC382D" strokeWidth="1.7" fill="none" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <path d="M6 10h2.5v2.5H6V10zm3.5 0H12v2.5H9.5V10zm3.5 0h2.5v2.5H13V10zm-3.5-3.2H12v2.5H9.5V6.8zm3.5 0h2.5v2.5H13V6.8zM3 13.5h15.5c.7 0 1.4-.4 1.8-1 .8.4 1.7.4 2.2-.1-.3-1.1-1.3-1.6-2.3-1.5-.2 1.5-1 2.2-1.7 2.2H3c0 3.7 2.7 6.4 7 6.4 5 0 8.5-2.6 10-6.2" fill="#2496ED" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#326CE5" strokeWidth="1.7" className={className} aria-hidden="true">
          <polygon points="12,2.5 20,7 20,17 12,21.5 4,17 4,7" fill="#326CE5" fillOpacity="0.18" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 5v4M12 15v4M6 8.5l3.5 2M14.5 13.5l3.5 2M18 8.5l-3.5 2M9.5 13.5L6 15.5" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth="1.6" className={className} aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 9l3 3-3 3M13 15h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'jenkins':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#D33833" />
          <path d="M9 12.5l2 2 4-4.5" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#F05032" strokeWidth="1.8" className={className} aria-hidden="true">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <circle cx="17" cy="9" r="2.2" />
          <path d="M7 8.2v7.6M17 11.2c0 3.5-2.5 4.8-10 4.8" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="1.7" className={className} aria-hidden="true">
          <path d="M6.5 18h11a4 4 0 00.5-7.97A5.5 5.5 0 007.2 8.7 4 4 0 006.5 18z" />
        </svg>
      );
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
          <rect x="7" y="3" width="5" height="6" rx="2.5" fill="#F24E1E" />
          <rect x="12" y="3" width="5" height="6" rx="2.5" fill="#FF7262" />
          <rect x="7" y="9" width="5" height="6" rx="2.5" fill="#A259FF" />
          <circle cx="14.5" cy="12" r="2.5" fill="#1ABCFE" />
          <path d="M7 15h5v3a2.5 2.5 0 01-5 0v-3z" fill="#0ACF83" />
        </svg>
      );
    case 'storyline':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="1.7" className={className} aria-hidden="true">
          <rect x="3" y="4" width="18" height="13" rx="2.5" />
          <polygon points="10,8.5 15.5,10.5 10,12.5" fill="#FB7185" stroke="none" />
          <path d="M7 20h10M12 17v3" strokeLinecap="round" />
        </svg>
      );
    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="1.8" className={className} aria-hidden="true">
          <path d="M4 17l6-5-6-5M12 19h8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="1.8" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.5" />
          <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
        </svg>
      );
  }
}
