import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { Reveal } from '../Components/Reveal';
import { SectionHeading } from '../Components/SectionHeading';

const links = [
  { icon: Github, label: 'GitHub', sub: 'rotiV3', href: 'https://github.com/rotiV3', external: true },
  { icon: Linkedin, label: 'LinkedIn', sub: 'vitor-zezere', href: 'https://linkedin.com/in/vitor-zezere', external: true },
  { icon: Mail, label: 'Email', sub: 'vitor.zezere@gmail.com', href: 'mailto:vitor.zezere@gmail.com', external: false },
];

export function Contact() {
  return (
    <section id="contact" className="section-visibility relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="03"
          label="Contact"
          title="Let's build something."
          intro="Have a project in mind, or want to talk through an idea? Zeration Ltd takes on custom web and desktop apps, e-commerce and AI integration work. Drop me a line."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          <ul className="grid gap-3 lg:col-span-3">
            {links.map(({ icon: Icon, label, sub, href, external }, i) => (
              <Reveal as="li" key={label} delay={i * 0.07}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors duration-300 hover:border-accent/50 hover:bg-surface-2"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-ink/50 text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-fg">{label}</span>
                    <span className="block truncate font-mono text-xs text-muted">{sub}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-dim transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal
            delay={0.15}
            className="flex flex-col justify-between rounded-2xl border border-accent/25 bg-accent/[0.04] p-7 lg:col-span-2"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Zeration Ltd</p>
              <p className="mt-3 leading-relaxed text-fg/85">
                Tell me what you're trying to build and I'll get back to you.
              </p>
            </div>
            <a
              href="mailto:vitor.zezere@gmail.com"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-strong hover:text-white"
            >
              <Mail size={16} aria-hidden="true" /> Send me an email
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
