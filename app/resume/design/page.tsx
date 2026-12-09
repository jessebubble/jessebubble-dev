import type { Metadata } from 'next';
import {
  ResumeDocument,
  type Experience,
  type Skill,
} from '../resume-document';

// Tailored for design engineering roles on marketing and product web teams
// (WorkOS's Design Engineer, Web). Visual and interactive work leads, with one
// full-stack line per role. Unlinked and kept out of search results; open it
// directly to print the PDF.
export const metadata: Metadata = {
  title: { absolute: 'Resume — Jesse Hernandez (Design)' },
  robots: { index: false, follow: false },
};

const EXPERIENCE: Experience[] = [
  {
    title: 'Freelance',
    role: 'Full-Stack Software Engineer (1099)',
    dates: '2026 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Designed Startup + Tech Week 2026’s visual identity and design system: a color-coded circuit for each of five tracks on one black, white, and magenta system with WCAG-checked tokens, and a WebGL hero shader that runs a current toward the cursor and settles into a still mark for reduced motion.',
      'Shipped it as the public site, staff admin, and branded screens for the in-room TVs, then built Geekdom’s site and membership platform: an apply-first flow on Stripe, a member portal, and room booking.',
    ],
    links: ['sasw.co', 'geekdom.com', 'jessebubble.dev/work/next-sasw'],
  },
  {
    title: '434 MEDIA',
    role: 'Software Engineer (Contract)',
    dates: 'Jan 2025 – 2026',
    location: 'San Antonio, TX',
    bullets: [
      'Built San Antonio Tech Day 2026 on the “Invented Here” design system (OKLCH tokens, one Tech Bloc red), with the speaker and pitch calls on an interactive lanyard badge you grab and spin, built in Three.js and React Three Fiber.',
      'Built the agency site around a neutral token scale that lets client work bring the color, with display type and headlines that scramble before they settle, and every internal tool from one small kit of drawers, kanban boards, and stat cards.',
      'Built the Alamo Ventures portal with a brand blue tuned to 7:1 contrast and a mobile tab bar that slides between tabs, plus Stripe dues and a Claude-curated news pipeline.',
    ],
    links: ['sanantoniotechday.com', '434media.com', 'jessebubble.dev/work/techday'],
  },
  {
    title: 'DEVSA',
    role: 'Founder & Executive Director',
    dates: 'Mar 2024 – Present',
    location: 'San Antonio, TX',
    bullets: [
      'Founded and lead a 501(c)(3) connecting San Antonio’s learners and builders with 30 tech groups, 16 partners, and four conferences a year.',
      'Designed and built devsa.community, open source: one page frame where each conference gets its own sub-brand, Geist Pixel type, and share images for every page. Launched DEVSA TV on public access TV and DEVSA FM, an ASCII livestream drawn on canvas.',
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
    items: 'TypeScript, React, Next.js (App Router, Server Components), Tailwind CSS, Motion, CSS animation, HTML',
  },
  {
    area: 'Creative',
    items: 'WebGL shaders, Three.js, React Three Fiber, canvas, generated OG images',
  },
  {
    area: 'Design',
    items: 'visual identity, design systems and tokens (OKLCH), typography, accessibility (WCAG, reduced motion), Illustrator',
  },
  {
    area: 'Full stack',
    items: 'Node.js, Firebase, Stripe, Vercel, AI SDK, Claude Code',
  },
];

const SUMMARY =
  'Full-stack engineer who designs and builds interactive web experiences: visual identities, design systems, launch-ready sites, and the WebGL and motion work that make them feel alive, shipped on Next.js and Vercel. Builds the platform underneath too, from auth and payments to AI workflows. Founder of DEVSA, community infrastructure for San Antonio’s learners and builders.';

export default function DesignResumePage() {
  return (
    <ResumeDocument
      headline="Full-Stack Engineer · Design & Web"
      summary={SUMMARY}
      experience={EXPERIENCE}
      skills={SKILLS}
    />
  );
}
