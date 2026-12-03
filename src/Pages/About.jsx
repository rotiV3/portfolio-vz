import { motion } from 'motion/react';
import { Bot, Globe, Monitor, ShoppingCart } from 'lucide-react';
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

const services = [
  { icon: Globe, label: 'Custom web apps' },
  { icon: Monitor, label: 'Desktop apps' },
  { icon: ShoppingCart, label: 'E-commerce' },
  { icon: Bot, label: 'AI integration & automation' },
];

const facts = [
  ['Location', 'Gloucester, UK'],
  ['Role', 'Founder, Zeration Ltd'],
  ['Focus', 'C# / .NET'],
  ['GitHub', 'rotiV3'],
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
        <SectionHeading index="01" label="About" title="Engineer by trade, founder by choice." />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Bio + founder */}
          <div className="space-y-6 lg:col-span-3">
            <Reveal className="rounded-2xl border border-line bg-surface p-7 sm:p-8">
              <p className="leading-relaxed text-fg/85">
                I'm a software engineer based in Gloucester, UK. I like building clean, functional
                software, from enterprise attendance systems to desktop overlays for gaming. My
                background spans backend .NET to modern React frontends.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                I'm currently deepening my skills in cloud infrastructure, self-hosting on Proxmox,
                and exploring where great UX meets solid backend architecture.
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

            <Reveal delay={0.08} className="rounded-2xl border border-accent/25 bg-accent/[0.04] p-7 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Founder, Zeration Ltd</p>
              <p className="mt-3 leading-relaxed text-fg/85">
                I'm the founder and lead engineer behind Zeration Ltd, a Gloucester-based agency
                building bespoke software for clients: custom web and desktop applications,
                e-commerce, and AI integration and automation.
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {services.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-3 rounded-lg border border-line bg-ink/40 px-3.5 py-2.5 text-sm text-fg/90">
                    <Icon size={16} className="shrink-0 text-accent" aria-hidden="true" />
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Skills */}
          <Reveal delay={0.12} className="rounded-2xl border border-line bg-surface p-7 sm:p-8 lg:col-span-2">
            <div className="mb-6 flex items-baseline justify-between">
              <h3 className="font-semibold text-fg">Skills</h3>
              <span className="font-mono text-xs text-dim">self-assessed</span>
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
