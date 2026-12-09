import {
  ResumeDocument,
  type Experience,
  type Skill,
} from './resume-document';

const EXPERIENCE: Experience[] = [
  {
    title: 'Freelance',
    role: 'Full-Stack Software Engineer (1099)',
    dates: '2026 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Built Geekdom’s membership platform: an apply-first flow where the Stripe webhook, not the redirect, creates the member; a member portal with passwordless sign-in and transactional room booking; a staff admin.',
      'Designed and shipped Startup + Tech Week 2026 with Geekdom’s team: the visual identity, public site, staff admin, check-in that safely replays when venue wifi drops, and branded screens for the in-room TVs.',
    ],
    links: ['geekdom.com', 'sasw.co', 'github.com/sasw-geekdom/next-sasw'],
  },
  {
    title: '434 MEDIA',
    role: 'Software Engineer (Contract)',
    dates: 'Jan 2025 – 2026',
    location: 'San Antonio, TX',
    bullets: [
      'Built the Alamo Ventures member portal (140+ investors, $7M+ deployed): invite-only auth, Stripe dues with an idempotent webhook, Claude-curated portfolio news, and a founder intake behind a flag.',
      'Built the agency’s go-to-market systems: a CRM, outreach sequences, nine scheduled data-sync jobs, and AI prospecting where a tool call turns plain-English requests into validated Apollo searches within per-user credit budgets.',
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
      'Founded and lead a 501(c)(3) connecting San Antonio’s learners and builders with 30 tech groups, 16 partners including Geekdom, Tech Bloc, UTSA, and the PyTexas Foundation, and four conferences a year.',
      'Built and open-sourced the platform on Next.js and Firebase, with no stored keys (Vercel OIDC): organizer and admin roles, RSVPs with reminders, contract-tested calendar feeds, Discord automation, and Stripe donations.',
      'Launched and co-host DEVSA TV on TVSA, San Antonio’s public access channel (Spectrum, Grande, AT&T, from Dec 2026), and DEVSA FM, an open-source ASCII lofi livestream anyone can add a scene to.',
      'Co-hosted Zero to Agent with Vercel. For SA Startup + Tech Week 2026, ran the tech track, activated 13 events, held the Give-a-LOT computer drive with learnOPENtech, and put 7 speakers on the main stage at Texas Public Radio.',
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
    area: 'Frontend',
    items: 'TypeScript, JavaScript, React, Next.js (App Router, Server Components), HTML, CSS, Tailwind CSS, WebGL',
  },
  {
    area: 'Backend',
    items: 'Node.js, REST APIs, Firebase Auth, Firestore, Stripe webhooks, Resend, zod',
  },
  {
    area: 'AI',
    items: 'AI SDK (structured outputs, tool calling), AI Gateway, Claude API, Claude Code, MCP',
  },
  {
    area: 'Platform',
    items: 'Vercel (cron jobs, Blob, BotID, Analytics), Git, GitHub, Vitest',
  },
  {
    area: 'Design & web',
    items: 'design systems, accessibility (WCAG), SEO (structured data, OG images), Adobe Illustrator',
  },
];

const SUMMARY =
  'Full-stack software engineer who works inside client organizations from discovery to handoff, shipping production Next.js apps on Vercel: public sites, internal tools, APIs, payments, and AI workflows built with the AI SDK and Claude. Develops with Claude Code. Founder of DEVSA, community infrastructure for San Antonio’s learners and builders.';

export default function ResumePage() {
  return (
    <ResumeDocument
      headline="Full-Stack Software Engineer"
      summary={SUMMARY}
      experience={EXPERIENCE}
      skills={SKILLS}
    />
  );
}
