import { motion } from 'motion/react';
import { Reveal } from '../Components/Reveal';
import { SectionHeading } from '../Components/SectionHeading';

// Self-reported levels.
const skills = [
  { name: 'C#', level: 85 },
  { name: '.NET / ASP.NET', level: 80 },
  { name: 'Blazor / MudBlazor', level: 75 },
  { name: 'React', level: 65 },
  { name: 'Python', level: 60 },
  { name: 'SQL', level: 70 },
  { name: 'Git', level: 78 },
  { name: 'Docker', level: 50 },
];

const facts = [
  ['Location', 'Gloucester, UK'],
  ['Focus', 'C# / .NET'],
  ['GitHub', 'rotiV3'],
  ['Status', 'Open to work'],
];

function SkillBar({ name, level, index }) {
  return (
    <li>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="text-fg/90">{name}</span>
        <span className="font-mono text-muted">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-line" role="presentation">
        <motion.div
          className="h-full rounded-full bg-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </li>
  );
}

export function About() {
  return (
    <section id="about" className="section-visibility relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" label="— Server screen opening —" title="About Me" />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Bio */}
          <div className="lg:col-span-3">
            <Reveal className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <p className="leading-relaxed text-fg/85">
                I'm a Junior C# Developer based in Gloucester, UK. I love building clean,
                functional software — from enterprise attendance systems to desktop overlays
                for gaming. My background spans backend .NET to modern React frontends.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Currently deepening my skills in cloud infrastructure, self-hosting on Proxmox,
                and exploring the intersection of great UX and solid backend architecture.
              </p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-xs text-dim">{k}</dt>
                    <dd className="mt-0.5 text-fg">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Skills */}
          <Reveal delay={0.12} className="rounded-2xl border border-line bg-surface p-7 sm:p-8 lg:col-span-2">
            <div className="mb-6">
              <h3 className="font-semibold text-fg">Skills</h3>
            </div>
            <ul className="space-y-4">
              {skills.map((s, i) => (
                <SkillBar key={s.name} name={s.name} level={s.level} index={i} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
