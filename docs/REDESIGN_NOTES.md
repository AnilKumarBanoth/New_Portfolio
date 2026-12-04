# Living Landscape Redesign Notes (`/docs/REDESIGN_NOTES.md`)

**Project:** Banoth Anil Kumar — *The Living Landscape* Portfolio  
**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · sql.js

---

## 1. Visual & Design System Direction
- **Palette:** Warm Ivory (`#F6F4EC`), Soft Cream (`#EFEDE2`), Deep Forest Green (`#244B3C`), Sage (`#879F83`), Light Meadow (`#DDE8D9`), Mist Blue (`#A8C5C7`), Soft Terracotta (`#C57C56` / `#9E5532` AA text), Deep Charcoal (`#26332D`), and Muted Natural Grey-Green (`#54635A`).
- **Typography:** Editorial display serif (`Instrument Serif` / `Fraunces`) for primary titles, readable sans-serif (`Manrope`) for body text, navigation, and controls, and `JetBrains Mono` reserved exclusively for technical details, schema definitions, and SQL queries.
- **Atmospheric Narrative:** Implemented `src/components/LivingLandscape.tsx` and `src/styles/living-landscape.css` using `framer-motion`'s `useScroll()`, `useSpring()`, and `useTransform()` to drive a continuous, reversible scroll-controlled Day-to-Night transition (`0%` bright morning sky & sun rays → `35%` afternoon → `55%` golden hour → `75%` orange sunset → `90%` sun disappearing below horizon → `100%` peaceful blue twilight with subtle stars and fireflies), paired with independent GPU-composited wind animations across trees, foreground branches, leaf clusters, drifting leaves, and swaying meadow grass (`prefers-reduced-motion` and hidden-tab pause supported).

## 2. Retained, Improved & Removed Features
### Retained & Improved
- **Selected Work & Case Studies:** Moved directly below the Hero & compact career strip; structured as 1 featured spotlight (`Borewell Master`), 2 supporting cards (`StrataPulse`, `Enterprise Employee Management System`), and 3 expandable interactive learning / design studies (`World to India Data Centre Map`, `From HVAC to Liquid Cooling`, `Metro Train Control Training Deck`). Added honest status badges (`Live Application`, `GitHub Project`, `Interactive Learning Project`, `Design Prototype`, `Confidential Client Work`) and a consistent 11-part case study flow.
- **Explore the Database Lab (`SqlLabPanel.tsx`) & DBA Runbooks (`DbaShowcase.tsx`):** Integrated an inline interactive SQLite WASM query editor with sample schema, selectable example queries, result table, and reset control—clearly labeled as sample demonstration data—while retaining the 50k-row `EXPLAIN QUERY PLAN` benchmark and terminal modal.
- **GitHub Activity Snapshot (`GitHubLiveSection.tsx`):** Retained 15-minute cached live GitHub API telemetry with static fallback (`GITHUB_FALLBACK_REPOS`) and moved the full searchable repository catalog (`AllRepositoriesSection.tsx`) into a clean expandable archive.
- **Design & E-Learning Showcases:** Preserved live Figma prototype links/embeds (`Bloomify`, `Fitness App`, `Makeup Kit`) and Storyline 360 architecture patterns with clear process framing (`Problem → Wireframe → Visual Design → Prototype`) and client confidentiality protection.
- **How I Work with AI (`AiWorkflowSection.tsx`):** Added a concise section grounded strictly in Borewell Master's documented workflow, separating AI-assisted layout exploration from human engineering decisions and validation.
- **Portfolio Q&A (`AskAboutMeWidget.tsx`):** Replaced the misleading "AI Assistant" branding with an honest local portfolio search widget linking directly to verified sections.

### Removed or Replaced
- Replaced the black **Wormhole Constellation Vortex** canvas (`LiveAmbientCanvas.tsx`) and neon-cyan dark-glass theme with the calm **Living Landscape** backdrop and daylight tokens.
- Removed `CyberMascot` badges, `HeroCore3D` wireframe widget, terminal typing hero lines, repeated system-status badges, audio/music controls in the header, and the hidden `hire` keyboard easter egg.
- Replaced empty dashed screenshot upload slots with clearly labeled conceptual project illustrations and bespoke SVG architectural diagrams.
- Removed client-side `VITE_GITHUB_TOKEN` header handling in `src/services/githubService.ts` and added strict Content-Security-Policy headers in `vercel.json` and `netlify.toml`.

## 3. Decorative Nature Imagery Notice
- The three landscape photographs (`hero-valley-*.webp`, `forest-river-*.webp`, `sunset-horizon-*.webp`) in `public/images/landscape/` are generated decorative editorial scenery used strictly as atmospheric backdrops (`alt=""`, `aria-hidden="true"`). They are never presented as real physical locations or product screenshots.
