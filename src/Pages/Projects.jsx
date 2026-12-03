import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Reveal } from '../Components/Reveal';
import { SectionHeading } from '../Components/SectionHeading';

const projects = [
  {
    title: 'Game Overlay',
    description:
      'Desktop overlay displaying real-time contextual game data. Built in C# with custom UI rendering and event handling.',
    tech: ['C#', '.NET', 'WPF'],
    links: [{ kind: 'source', href: 'https://github.com/rotiV3/WhalleyBotOverlay' }],
  },
  {
    title: 'Enterprise Attendance',
    description:
      'Dynamic HR data collection system with a rich UI. Designed for enterprise-scale attendance management.',
    tech: ['ASP.NET', 'Blazor', 'MudBlazor'],
    links: [{ kind: 'demo', href: 'https://attendanceapp-demo.zeration.com/' }],
  },
  {
    title: 'Portfolio VZ',
    description:
      'This site: a React/Vite portfolio with a lightweight Three.js hero, GSAP scroll motion and Tailwind styling.',
    tech: ['React', 'Three.js', 'GSAP', 'Tailwind'],
    links: [{ kind: 'source', href: 'https://github.com/rotiV3/portfolio-vz' }],
  },
];

const LINK_META = {
  source: { label: 'Source', Icon: Github },
  demo: { label: 'Live demo', Icon: ExternalLink },
};

function ProjectCard({ project, index }) {
  const [primary] = project.links;
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50 hover:bg-surface-2">
        <div className="mb-8 flex items-start justify-between">
          <span className="font-mono text-xs text-dim">{String(index + 1).padStart(2, '0')}</span>
          <ArrowUpRight
            size={18}
            aria-hidden="true"
            className="text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>

        <h3 className="text-xl font-semibold tracking-tight text-fg">
          {/* Stretched link: the whole card is clickable, one tab stop */}
          <a
            href={primary.href}
            target="_blank"
            rel="noreferrer"
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-offset-4"
            aria-label={`${project.title} — ${LINK_META[primary.kind].label}`}
          >
            {project.title}
          </a>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line bg-ink/50 px-2.5 py-1 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-4 border-t border-line pt-4 text-sm text-fg/80">
          {project.links.map(({ kind }) => {
            const { label, Icon } = LINK_META[kind];
            return (
              <span key={kind} className="flex items-center gap-1.5 group-hover:text-accent">
                <Icon size={15} aria-hidden="true" /> {label}
              </span>
            );
          })}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-visibility relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          label="Projects"
          title="Selected work"
          intro="A desktop app, an enterprise web app and this site: C#/.NET on the back end, React where it counts."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
