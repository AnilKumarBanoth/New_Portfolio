# Banoth Anil Kumar — Personal Portfolio

Personal portfolio built with **React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Web Audio API, and sql.js**. Designed around a 10–30 second HR review flow paired with a pure black **Wormhole Constellation Vortex** interactive background and dark glass UI.

## Key Sections & Features

- **Wormhole Constellation Vortex (`LiveAmbientCanvas.tsx`)**: Pure black space canvas with concentric dashed constellation rings funneling into a central dark vortex (`100%` intensity in Hero, `~20%` below Hero), scroll-driven slow zoom & rotation, gentle mouse parallax + cursor highlight glow, `document.hidden` pause, `prefers-reduced-motion` static frame, and static CSS fallback on low-power devices.
- **Hero & 4-Fact Snapshot Strip**: `"Open to work - India - Remote friendly"` badge, 3 role chips (`Full-Stack Developer`, `DBA`, `Figma & Interactive Designer`), Download CV & Contact CTAs, plus factual snapshot cards (**B.Tech May 2026**, **DBA Internship Jun–Aug 2026**, **Storyline 360 Client Work**, **4 Case Studies**).
- **Filterable Flagship Projects (`All / Full-Stack / Design / E-learning`)**: Case studies (`Borewell Master`, `World to India Data Centre Map`, `From HVAC to Liquid Cooling`, `Metro Train Control Training Deck`) opening full `Problem -> My Role -> Process -> Solution -> Result -> Tools`, connected inline **SVG Workflow Flowchart**, `/assets/projects/<project-name>/` gallery, and Live Demo / GitHub links.
- **5-Group Official Icon Skills (`Databases`, `Backend & Full-Stack`, `Frontend`, `Design (Figma)`, `E-learning`)**: Honest **Core / Working / Familiar** levels without percentage bars.
- **Interactive Experience Timeline**: Expandable milestones covering **Interactive Learning Designer (Nov 2026 – present)**, **Software Trainee DBA Intern (Jun–Aug 2026)**, and **B.Tech CSE (Completed May 2026)**.
- **Design Before/After Slider + E-Learning Showcase**: Interactive Figma comparisons, embedded Figma prototypes, and Storyline/Rise interaction previews.
- **Audio Toggles (OFF by Default)**: Visible mute/play toggles for subtle Web Audio hover/click SFX and ambient track.

---

## How to Add a New Project & Real Images

### 1. Drop Images/GIFs into `public/assets/`
Each project has its dedicated folder inside `public/assets/projects/`:
- `public/assets/projects/borewell-master/`
- `public/assets/projects/world-to-india-dc-map/`
- `public/assets/projects/hvac-to-liquid-cooling/`
- `public/assets/projects/metro-train-control-deck/`

Design Before/After images go into `public/assets/design/` (`<id>-before.webp`, `<id>-after.webp`) and E-Learning module captures go into `public/assets/elearning/`. Use optimized `.webp`, `.avif`, or `.gif` files. Any empty slot renders a labeled placeholder automatically.

### 2. Register Project in `src/data/projects.ts`
Append a `ProjectCaseStudy` item to `PROJECTS` with:
- `slug`, `title`, `subtitle`, `category` (`'Full-Stack' | 'Design' | 'E-learning'`), `tags`
- `problem`, `role`, `process` (steps), `contribution` (solution), `result`, `technologies`
- `architectureSteps` (automatically drawn as an inline connected SVG flowchart)
- `assetFolder` and `gallerySlots` pointing to `/assets/projects/<slug>/...`
- Run `npm run sync:assets` (or `npm run build` / `npm run dev`) to refresh `src/data/assetManifest.ts`, and add `<url>` to `public/sitemap.xml`.

---

## Local Commands

```bash
npm install
npm run generate:cv   # Rebuild public/Banoth_Anil_Kumar_CV.pdf
npm run dev           # Sync /assets & run Vite dev server
npm run build         # Sync /assets, typecheck & build dist/
npm run preview       # Preview production build
```
