# Missing Inputs, Application Screenshots & Pending Verifications (`/docs/MISSING.md`)

Everything awaiting real application screenshots, raw Figma exports, or credential verification links is tracked honestly here—never fabricated in code or UI.

---

## 1. Missing Source Files
- `/inputs/Master_CV.pdf` — Portfolio data and `public/Banoth_Anil_Kumar_CV.pdf` are synced from audited CV records in `CONTENT_AUDIT.md`. Supply your latest Master CV if additional roles or details need updates.

---

## 2. Application Screenshots (`/public/assets/projects/`)
Projects currently render genuine repository-derived **Database Schema & Architecture Blueprints** (`ProjectVisualPreview.tsx`) rather than fake UI screens until actual application screenshots are added:

| Project | Destination Folder & Suggested Files | Current Visual Behavior |
| --- | --- | --- |
| **Jalaganga Borewells ERP (Borewell Master)** | `public/assets/projects/jalaganga-borewells-erp/` (`calculator.webp`, `ledger.webp`) | PostgreSQL `database/schema.sql` & Zod offline-sync architecture diagram (Live Vercel link active) |
| **StrataPulse** | `public/assets/projects/stratapulse/` (`command-center.webp`, `incident-audit.webp`) | Prisma 6 schema (`MonitorCheck`, `Incident`, `AuditLog`) & SSRF CIDR guard diagram |
| **Amrutam Telemedicine Backend** | `public/assets/projects/amrutam-telemedicine-backend/` (`schema.webp`) | `sql/02_partitioning.sql` & `03_indexes_and_constraints.sql` (partial + GIN indexes) diagram |
| **HROne Attendance & Analytics API** | `public/assets/projects/hrone-attendance-api/` (`swagger.webp`) | MongoDB compound unique index (`{emp_code, date}`) & `$setWindowFields` pipeline diagram |
| **Enterprise HR Management** | `public/assets/projects/enterprise-hr/` (`directory.webp`) | Spring Boot 3 JPA + Angular + H2/MySQL/PostgreSQL profile architecture diagram |
| **TaskFlow Pro** | `public/assets/projects/taskflow-pro/` (`dashboard.webp`) | MERN + JWT/bcrypt user-scoped MongoDB architecture diagram |

---

## 3. UI/UX Design Exports (`/public/assets/design/`)
- `public/assets/design/` (`flowpay-before.webp`, `flowpay-after.webp`, `bloomify-before.webp`, `bloomify-after.webp`, `fitness-before.webp`, `fitness-after.webp`, `makeup-before.webp`, `makeup-after.webp`) — Live Figma prototype embeds work directly for `Bloomify`, `Fitness App`, and `Makeup Kit`; export `.webp` screen captures into `public/assets/design/` to replace conceptual previews and structural comparison cards.

After placing `.webp` or `.avif` captures in `public/assets/...`, run `npm run sync:assets` (runs automatically on `npm run dev` and `npm run build`).

---

## 4. Certificates & Operational Verifications
1. **Google Cloud Certification (`src/data/profile.ts`)**: Supply exact Google Cloud badge/course title, completion year, and official verification URL.
2. **NPTEL Cloud Computing (`src/data/profile.ts`)**: Supply issue year and official NPTEL verification URL.
3. **DBA Internship Incident Notes (`src/components/DbaExperienceSection.tsx`)**: Operational troubleshooting examples (`CrashLoopBackOff`, `Terminating` pods, `Prometheus/PMM`) are honestly framed as operational checks and technical explorations; update if you have specific non-confidential log excerpts or approved notes to share.
