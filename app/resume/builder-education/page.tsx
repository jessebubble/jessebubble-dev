import type { Metadata } from 'next';
import {
  ResumeDocument,
  type Experience,
  type Skill,
} from '../resume-document';

// Tailored for technical educator roles that teach developers to build with AI
// (OpenAI's Builder Education Lead). Leads with teaching and community, keeps
// the AI workflow evidence close. Unlinked and kept out of search results;
// open it directly to print the PDF.
export const metadata: Metadata = {
  title: { absolute: 'Resume — Jesse Hernandez (Builder Education)' },
  robots: { index: false, follow: false },
};

const EXPERIENCE: Experience[] = [
  {
    title: 'DEVSA',
    role: 'Founder & Executive Director',
    dates: 'Mar 2024 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Founded and lead a 501(c)(3) that connects the people building San Antonio tech: 25 community groups, 16 partners including Geekdom, Tech Bloc, UTSA, and the PyTexas Foundation, and four conferences.',
      'Launched and co-host DEVSA TV on public access TV, pairing a community spotlight with a featured talk each episode, and DEVSA FM, an open-source livestream with a starter scene and guide so anyone can contribute.',
      'Built and open-sourced DEVSA’s platform (600+ events since 2024) and localhost, a reusable starter for building on San Antonio’s open data.',
      'Co-hosted Zero to Agent with Vercel, a pop-up on building AI agents. Ran the SA Startup + Tech Week 2026 tech track and put 7 local speakers on the main stage.',
    ],
    links: ['devsa.community', 'github.com/devsanantonio'],
  },
  {
    title: 'Freelance',
    role: 'Full-Stack Software Engineer (1099)',
    dates: '2026 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Took Geekdom’s membership club from discovery to production with its staff: applications, Stripe billing, a member portal, and room booking. Shipped the Startup + Tech Week 2026 platform with a handoff guide for its next owner.',
    ],
    links: ['geekdom.com', 'sasw.co'],
  },
  {
    title: '434 MEDIA',
    role: 'Software Engineer (Contract)',
    dates: 'Jan 2025 – 2026',
    location: 'San Antonio, TX',
    bullets: [
      'Built production AI workflows with the AI SDK and AI Gateway: a Claude pipeline that drafts news for human review, tool calls that turn plain-English requests into validated API searches, and in-app image and video generation across several model providers.',
      'Led 9 City of San Antonio ambassador interns across three teams for 8 weeks: a sandbox build, a security audit of it, and sales funnel research that fed the agency’s CRM.',
    ],
    links: ['434media.com'],
  },
  {
    title: 'Strategic Education, Inc.',
    role: 'Web Development Instructor',
    dates: 'May 2023 – Nov 2023',
    location: 'San Antonio, TX',
    bullets: [
      'Taught HTML, CSS, JavaScript, React, and Node to career-changing students, designing exercises and giving hands-on guidance as they built their first full-stack projects.',
    ],
    links: [],
  },
];

const SKILLS: Skill[] = [
  {
    area: 'Teaching',
    items: 'exercise design, live instruction, live troubleshooting, technical writing, public speaking, on-camera hosting',
  },
  {
    area: 'AI',
    items: 'AI SDK (tool calling, structured outputs), AI Gateway (multi-model), Claude API, coding agents (Claude Code), MCP',
  },
  {
    area: 'Engineering',
    items: 'TypeScript, JavaScript, React, Next.js, Node.js, REST APIs, Git and GitHub, Vercel, Firebase, Stripe',
  },
  {
    area: 'Community',
    items: 'events and conferences, speaker programs, open-source contribution guides, partnerships',
  },
];

const SUMMARY =
  'Software engineer and technical educator who builds with AI and teaches others to do the same. Ships production apps and AI workflows on Next.js and Vercel, taught web development to career changers, and founded DEVSA, a nonprofit that connects the people building San Antonio tech through events, conferences, and a show on public access TV.';

export default function BuilderEducationResumePage() {
  return (
    <ResumeDocument
      headline="Software Engineer & Technical Educator"
      summary={SUMMARY}
      experience={EXPERIENCE}
      skills={SKILLS}
    />
  );
}
