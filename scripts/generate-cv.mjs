import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  HIRING_LOGISTICS,
  PERSON,
  SKILL_GROUPS,
} from '../src/data/profile.ts';

const outPath = path.resolve(process.cwd(), 'public', 'Banoth_Anil_Kumar_CV.pdf');
fs.mkdirSync(path.dirname(outPath), { recursive: true });

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 32, bottom: 28, left: 40, right: 40 },
  info: {
    Title: `${PERSON.name} - CV`,
    Author: PERSON.name,
    Subject: 'Database Administration, Software Engineering & UI/UX Design',
  },
});

const stream = fs.createWriteStream(outPath);
doc.pipe(stream);

const DARK = '#111827';
const MUTED = '#374151';
const RULE = '#D1D5DB';

function sectionHeading(title) {
  doc.moveDown(0.4);
  doc.font('Helvetica-Bold').fontSize(9.6).fillColor(DARK).text(title.toUpperCase());
  const y = doc.y + 1.5;
  doc.moveTo(40, y).lineTo(555, y).lineWidth(0.75).strokeColor(RULE).stroke();
  doc.moveDown(0.28);
}

function bullet(text) {
  doc.font('Helvetica').fontSize(8.75).fillColor(MUTED).text(`•  ${text}`, {
    indent: 6,
    lineGap: 1.0,
  });
}

doc.font('Helvetica-Bold').fontSize(16.2).fillColor(DARK).text(PERSON.name.toUpperCase());
doc.moveDown(0.08);
doc
  .font('Helvetica-Bold')
  .fontSize(9.0)
  .fillColor(MUTED)
  .text('DATABASE ADMINISTRATION | DATABASE / SQL ENGINEER | SOFTWARE ENGINEER | UI/UX DESIGN');
doc.moveDown(0.12);
doc
  .font('Helvetica')
  .fontSize(8.3)
  .fillColor(MUTED)
  .text(`${PERSON.location}  |  ${PERSON.phone}  |  ${PERSON.email}  |  ${HIRING_LOGISTICS.availabilityStatus}`);
doc
  .font('Helvetica')
  .fontSize(8.3)
  .fillColor(MUTED)
  .text(`anilbanoth.dev  |  github.com/${PERSON.githubHandle}  |  linkedin.com/in/90146anilkumar  |  x.com/AnilNayak525136`);

sectionHeading('Summary');
doc
  .font('Helvetica')
  .fontSize(8.7)
  .fillColor(MUTED)
  .text(
    `Computer Science and Engineering graduate (B.Tech, May 2026) focused on database administration, SQL/backend systems, and full-stack software development, with UI/UX design in Figma as a supporting specialization. DBA intern at Vision Waves Technologies across Dev, QA, SIT, Demo, and Production.`,
    { lineGap: 1.0 },
  );

sectionHeading('Experience');
for (const exp of EXPERIENCE.filter((e) => e.id !== 'btech-cse-degree')) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9.2)
    .fillColor(DARK)
    .text(`${exp.role} — ${exp.company}`, { continued: true });
  doc.font('Helvetica').fontSize(8.7).fillColor(MUTED).text(`   (${exp.period})`);
  doc.moveDown(0.14);
  for (const pillar of exp.pillars) {
    for (const pt of pillar.points) {
      bullet(pt);
    }
  }
}

sectionHeading('Selected Software & Database Projects');
doc
  .font('Helvetica-Bold')
  .fontSize(9.0)
  .fillColor(DARK)
  .text('Jalaganga Borewells ERP — Live Business & Expense Web App (Next.js 14, TypeScript, Supabase PostgreSQL, Vercel)');
bullet(
  'Unified 3 legacy forms into one live PostgreSQL-backed ERP with Zod calculation rules, append-only partial payments, and browser offline fallback.',
);

doc.moveDown(0.14);
doc
  .font('Helvetica-Bold')
  .fontSize(9.0)
  .fillColor(DARK)
  .text('StrataPulse & Amrutam Telemedicine Backend (PostgreSQL, Prisma, SQL Partitioning, GIN/Partial Indexes, Docker, K8s)');
bullet(
  'Engineered composite-indexed PostgreSQL/Prisma schemas, SSRF probe CIDR guards, monthly SQL range partitioning, and Kubernetes manifests.',
);

doc.moveDown(0.14);
doc
  .font('Helvetica-Bold')
  .fontSize(9.0)
  .fillColor(DARK)
  .text('HROne Attendance API, Enterprise HR & TaskFlow Pro (FastAPI, MongoDB, Java Spring Boot 3, Angular, MERN)');
bullet(
  'Built MongoDB unique compound index concurrency guards, Spring Boot 3 JPA multi-datasource REST APIs, and JWT-isolated MERN CRUD workflows.',
);

doc.moveDown(0.14);
doc
  .font('Helvetica-Bold')
  .fontSize(9.0)
  .fillColor(DARK)
  .text('UI/UX Design (Supporting Specialization) — FlowPay, Bloomify, Fitness & Makeup Kit (Figma)');
bullet(
  'Designed clickable Figma prototypes and token-based UI layouts balancing visual hierarchy and user flow clarity.',
);

sectionHeading('Technical Skills');
for (const grp of SKILL_GROUPS) {
  const names = grp.items.map((i) => i.name).join(', ');
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(DARK).text(`${grp.title}: `, { continued: true });
  doc.font('Helvetica').fontSize(8.5).fillColor(MUTED).text(names, { lineGap: 1.0 });
}

sectionHeading('Education');
for (const edu of EDUCATION) {
  doc
    .font('Helvetica-Bold')
    .fontSize(8.7)
    .fillColor(DARK)
    .text(`${edu.degree} in ${edu.field}`, { continued: true });
  doc.font('Helvetica').fontSize(8.7).fillColor(MUTED).text(` — ${edu.institution}, ${edu.location} (${edu.period})`);
}

sectionHeading('Certifications & Additional Work');
for (const cert of CERTIFICATIONS) {
  const cleanScope = cert.dateOrScope.replace(/\s*·?\s*Verification pending/gi, '').trim();
  const suffix = cleanScope ? ` (${cleanScope})` : '';
  bullet(`${cert.title} — ${cert.issuer}${suffix}`);
}
bullet(PERSON.partTimeNote);

doc.end();
stream.on('finish', () => {
  console.log('Generated synced ATS CV PDF at:', outPath);
});
