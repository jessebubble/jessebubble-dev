import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS, getProject, logoCursor } from '@/lib/projects';

const BOOKING_URL =
  'https://calendar.google.com/calendar/appointments/schedules/AcZssZ25O6CZahJZp7SHsfNznoZZFlf6VW6VfzFL3__oN0rrmAP3bLo660A4dZV9zuJXx-qR-1_Vwu-q?gv=true';
const EMAIL = 'jesseovr@gmail.com';

// Professional links first, social last
const LINKS = [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jessebubble' },
  { label: 'GitHub', url: 'https://github.com/jessebubble' },
  { label: 'Resume', url: '/resume' },
  { label: 'X', url: 'https://twitter.com/jessebubble' },
  { label: 'Instagram', url: 'https://instagram.com/jessebubble' },
];

function ProjectLink({ slug, children }: { slug: string; children?: string }) {
  const project = getProject(slug);
  if (!project) return null;
  return (
    <Link
      href={`/work/${slug}`}
      className="text-link"
    >
      {children ?? project.title}
    </Link>
  );
}

function External({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link"
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <div className="font-sans bg-background text-foreground min-h-dvh px-5 sm:px-10 lg:px-12 py-10 lg:py-12">
      <div className="max-w-352 mx-auto grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,1.6fr)_minmax(380px,1fr)] items-start">
        <main className="w-full max-w-150 text-[15px] sm:text-base leading-relaxed">
          <h1 className="font-pixel text-4xl sm:text-5xl tracking-tight leading-none">
            Jesse Hernandez
          </h1>
          <nav
            aria-label="Elsewhere"
            className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-nav mt-3 mb-8"
          >
            <span className="text-foreground">@jessebubble</span>
            {LINKS.map((l) => (
              <span key={l.label} className="flex items-baseline gap-x-2">
                <span aria-hidden="true">·</span>
                {l.url.startsWith('/') ? (
                  <Link href={l.url} className="text-link">
                    {l.label}
                  </Link>
                ) : (
                  <External href={l.url}>{l.label}</External>
                )}
              </span>
            ))}
          </nav>

          <div className="lg:hidden relative aspect-3/2 mb-10 border border-border bg-surface overflow-hidden">
            <Image
              src="/jesse-speaking.jpg"
              alt="Jesse speaking to a DEVSA gathering in San Antonio"
              fill
              loading="eager"
              sizes="(min-width: 1024px) 0px, 100vw"
              className="object-cover"
              style={{ objectPosition: '70% 40%' }}
            />
          </div>

          <section aria-label="Biography">
            <p className="text-pretty">
              Full-stack engineer in San Antonio. I work inside the
              organizations I build for, from discovery to handoff, with
              Next.js, Vercel, and Claude Code. I also founded <ProjectLink slug="devsa" />,
              community infrastructure for San Antonio&apos;s learners and
              builders: 30 tech groups,
              four conferences a year, and{' '}
              <Link href="/work/devsa#on-air" className="text-link">
                a show on public access TV
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="projects-heading" className="mt-10">
            <h2
              id="projects-heading"
              className="font-pixel text-xl tracking-tight mb-3"
            >
              Projects
            </h2>
            <div className="dim-rows border-t border-border">
              {PROJECTS.map((p) => (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 py-2.5 border-b border-border ${logoCursor(p.slug)}`}
                >
                  <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-x-3">
                    <span>{p.title}</span>
                    <span className="text-[13px] text-nav">{p.tag}</span>
                  </span>
                  <span className="text-[13px] text-nav whitespace-nowrap tabular-nums">
                    {p.byline}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section aria-labelledby="contact-heading" className="mt-10">
            <h2
              id="contact-heading"
              className="font-pixel text-xl tracking-tight mb-3"
            >
              Contact
            </h2>
            <p className="text-pretty">
              I&apos;m open to full-time engineering roles and taking on select
              contract work. Email{' '}
              <a href={`mailto:${EMAIL}`} className="text-link">{EMAIL}</a> or{' '}
              <External href={BOOKING_URL}>book a 30-minute call</External>.
            </p>
          </section>
        </main>

        <aside className="hidden lg:block sticky top-12 h-[calc(100svh-6rem)] min-h-[min(72svh,760px)] border border-border bg-surface overflow-hidden">
          <Image
            src="/jesse-speaking.jpg"
            alt="Jesse speaking to a DEVSA gathering in San Antonio"
            fill
            preload
            sizes="(min-width: 1024px) 40vw, 0px"
            className="object-cover"
            style={{ objectPosition: '80% 45%' }}
          />
        </aside>
      </div>
    </div>
  );
}
