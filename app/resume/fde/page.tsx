import type { Metadata } from 'next';
import {
  ResumeDocument,
  type Experience,
  type Skill,
} from '../resume-document';

// Tailored for forward-deployed engineering roles (Vercel, 11x). The same
// facts as the main resume, worded around discovery, shipping, AI, and
// handoff. Unlinked and kept out of search results; open it directly to
// print the PDF.
export const metadata: Metadata = {
  title: { absolute: 'Resume — Jesse Hernandez (Forward-Deployed)' },
  robots: { index: false, follow: false },
};

const EXPERIENCE: Experience[] = [
  {
    title: 'Freelance',
    role: 'Full-Stack Software Engineer (1099)',
    dates: '2026 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Embedded with Geekdom’s team to take its membership club from discovery to production: an apply-first flow where the Stripe webhook creates the member, a member portal, transactional room booking, and a re-runnable migration of existing members from Airtable.',
      'Designed and shipped Startup + Tech Week 2026 on the App Router: public site, staff admin, revalidation that carries admin edits across the site, check-in that safely replays when venue wifi drops, and a handoff guide for the next owner.',
    ],
    links: ['geekdom.com', 'sasw.co', 'github.com/sasw-geekdom/next-sasw'],
  },
  {
    title: '434 MEDIA',
    role: 'Software Engineer (Contract)',
    dates: 'Jan 2025 – 2026',
    location: 'San Antonio, TX',
    bullets: [
      'Took the Alamo Ventures member portal (140+ investors, $7M+ deployed) from a mock-data prototype to production: invite-only auth, Stripe dues with an idempotent webhook, and founder intake shipped behind a flag.',
      'Built production AI workflows with the AI SDK: a Claude pipeline that drafts portfolio news for human review before members see it, and a tool call that turns plain-English requests into validated Apollo searches within credit budgets.',
      'Led 9 City of San Antonio ambassador interns across three teams for 8 weeks: a sandbox build, a security audit of it, and sales funnel research that fed the agency’s CRM.',
    ],
    links: ['434media.com', 'jessebubble.dev/work/next-angels'],
  },
  {
    title: 'DEVSA',
    role: 'Founder & Executive Director',
    dates: 'Mar 2024 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Technical founder of a 501(c)(3) connecting San Antonio’s learners and builders with 30 tech groups, 16 partners including Geekdom, Tech Bloc, UTSA, and the PyTexas Foundation, and four conferences a year.',
      'Migrated the community calendar off Luma onto a Next.js platform I built and open-sourced (600+ events since 2024): organizer roles, contract-tested calendar feeds, and no stored keys via Vercel OIDC.',
      'Host events that put local developers on stage, and on public access TV with DEVSA TV. Co-hosted Zero to Agent with Vercel, and ran the SA Startup + Tech Week 2026 tech track.',
    ],
    links: ['devsa.community', 'github.com/devsanantonio/next-devsa'],
  },
  {
    title: 'Strategic Education, Inc.',
    role: 'Web Development Instructor',
    dates: 'May 2023 – Nov 2023',
    location: 'San Antonio, TX',
    bullets: [
      'Taught HTML, CSS, JavaScript, React, and Node to career changers and guided their first full-stack projects.',
    ],
    links: [],
  },
];

const SKILLS: Skill[] = [
  {
    area: 'Next.js',
    items: 'App Router, React Server Components, server actions, route handlers, revalidation, proxy, OG images, SEO and llms.txt',
  },
  {
    area: 'AI',
    items: 'AI SDK (tool calling, structured outputs), AI Gateway, Claude API, Claude Code, MCP, human-in-the-loop review',
  },
  {
    area: 'Platform',
    items: 'TypeScript, React, Node.js, Vercel (cron, Blob, BotID, OIDC), Firebase, Firestore, Stripe webhooks, Resend, zod',
  },
  {
    area: 'Customer-facing',
    items: 'technical discovery with client teams, handoff documentation, teaching, mentoring, public speaking',
  },
];

const SUMMARY =
  'Full-stack engineer who works inside client organizations from technical discovery to shipped TypeScript and handoff. Builds production Next.js apps on Vercel with the App Router and Server Components, and production AI workflows with the AI SDK and Claude. Technical founder of DEVSA, community infrastructure for San Antonio’s learners and builders.';

export default function FdeResumePage() {
  return (
    <ResumeDocument
      headline="Full-Stack Engineer · Next.js & AI"
      summary={SUMMARY}
      experience={EXPERIENCE}
      skills={SKILLS}
    />
  );
}
