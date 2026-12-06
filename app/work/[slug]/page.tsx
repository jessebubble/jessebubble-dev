import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  PROJECTS,
  getProject,
  type StackLayer,
} from '@/lib/projects';
import MediaLoop from '@/app/components/media-loop';

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const LAYER_LABELS: Record<StackLayer['layer'], string> = {
  framework: 'Framework',
  server: 'Server',
  api: 'API',
  data: 'Data',
  runtime: 'Runtime',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

function BuiltList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="text-nav shrink-0">–</span>
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function listInProse(items: string[]) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="font-sans bg-background text-foreground min-h-dvh px-5 sm:px-10 py-10 lg:py-12">
      <article className="max-w-150 mx-auto text-[15px] sm:text-base leading-relaxed">
        <Link href="/" className="text-sm text-nav hover:text-foreground transition-colors">
          ← jessebubble
        </Link>

        <h1 className="font-pixel text-3xl sm:text-4xl tracking-tight leading-tight mt-10">
          {project.title}
        </h1>
        <p className="text-sm text-nav mt-2">{project.tag}</p>

        <p className="text-pretty mt-8 text-lg leading-relaxed">
          {project.summary}
        </p>

        <dl className="mt-8 border-t border-border text-sm">
          {[
            { label: 'Client', value: project.client },
            { label: 'Timeline', value: project.timeline },
            { label: 'Role', value: `${project.role} · ${project.engagement}` },
          ].map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[6.5rem_1fr] gap-x-5 py-2.5 border-b border-border"
            >
              <dt className="text-nav">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[6.5rem_1fr] gap-x-5 py-2.5 border-b border-border">
            <dt className="text-nav">Links</dt>
            <dd className="flex flex-wrap gap-x-4">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                  Live site
                </a>
              )}
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link">
                  Source
                </a>
              ) : (
                <span className="text-nav">Source is private</span>
              )}
            </dd>
          </div>
        </dl>

        <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">Context</h2>
        <div className="flex flex-col gap-4">
          {project.context.map((paragraph) => (
            <p key={paragraph} className="text-pretty">
              {paragraph}
            </p>
          ))}
        </div>

        {project.photo && (
          <figure className="mt-10">
            <div className="relative aspect-4/3 border border-border bg-surface overflow-hidden">
              <Image
                src={project.photo.src}
                alt={project.photo.alt}
                fill
                sizes="(min-width: 640px) 600px, 100vw"
                className="object-cover"
                style={{ objectPosition: project.photo.position }}
              />
            </div>
            <figcaption className="text-[13px] text-nav mt-2 text-pretty">
              {project.photo.caption}
            </figcaption>
          </figure>
        )}

        <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">What I built</h2>
        {project.builtLead && (
          <p className="text-pretty mb-5">{project.builtLead}</p>
        )}
        {project.built.every((b): b is string => typeof b === 'string') ? (
          <BuiltList items={project.built} />
        ) : (
          <div className="flex flex-col gap-5">
            {project.built.map((group) =>
              typeof group === 'string' ? null : (
                <section key={group.label}>
                  <h3 className="text-[13px] text-nav mb-1.5">{group.label}</h3>
                  <BuiltList items={group.items} />
                </section>
              ),
            )}
          </div>
        )}

        {project.media && (
          <section id="on-air" aria-labelledby="on-air-heading" className="scroll-mt-10">
            <h2 id="on-air-heading" className="font-pixel text-xl tracking-tight mt-12 mb-5">
              On air
            </h2>
            <div className="flex flex-col gap-10">
              {project.media.map((m) => (
                <article key={m.title}>
                  <MediaLoop
                    video={m.video}
                    poster={m.poster}
                    alt={m.alt}
                    width={m.width}
                    height={m.height}
                  />
                  <h3 className="font-semibold mt-4">
                    {m.title}
                    <span className="font-normal text-[13px] text-nav"> · {m.kind}</span>
                  </h3>
                  <p className="text-pretty mt-1.5">{m.body}</p>
                  <p className="flex flex-wrap gap-x-4 mt-2 text-sm">
                    {m.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {l.label}
                      </a>
                    ))}
                  </p>
                </article>
              ))}
            </div>
          </section>
        )}

        {project.decisions && (
          <>
            <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">Decisions</h2>
            <dl className="border-t border-border">
              {project.decisions.map((d) => (
                <div key={d.title} className="py-3 border-b border-border">
                  <dt className="font-semibold">{d.title}</dt>
                  <dd className="text-pretty mt-1">{d.body}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">One source</h2>
        <p className="text-pretty">
          This codebase runs the {listInProse(project.surfaces)}.
        </p>

        <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">Stack</h2>
        <dl className="border-t border-border">
          {project.layers.map(({ layer, value }) => (
            <div
              key={layer}
              className="grid grid-cols-1 sm:grid-cols-[6.5rem_1fr] gap-x-5 gap-y-0.5 py-3 border-b border-border"
            >
              <dt className="text-[13px] text-nav sm:pt-0.5">{LAYER_LABELS[layer]}</dt>
              <dd className="text-pretty">{value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="font-pixel text-xl tracking-tight mt-12 mb-3">Design</h2>
        <p className="text-pretty">{project.design}</p>

        <footer className="mt-16 pt-6 border-t border-border flex items-baseline justify-between gap-4 text-sm text-nav">
          <Link href="/" className="hover:text-foreground transition-colors">
            All projects
          </Link>
          <Link
            href={`/work/${next.slug}`}
            className="text-link text-foreground"
          >
            Next: {next.title}
          </Link>
        </footer>
      </article>
    </div>
  );
}
