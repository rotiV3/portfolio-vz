import { motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Home({ visual }) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
      {/* Decorative 3D rack: faded behind the text on tablets, beside it on desktop (not loaded on phones) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full opacity-50 lg:w-1/2 lg:opacity-100">
        {visual}
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <motion.p
            {...fade(0.05)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Founder, Zeration Ltd
          </motion.p>

          <motion.h1 {...fade(0.15)} className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Vitor Zezere
          </motion.h1>

          <motion.p {...fade(0.25)} className="mt-4 text-xl text-fg/90 sm:text-2xl">
            Software engineer building bespoke web &amp; desktop software.
          </motion.p>

          <motion.p {...fade(0.35)} className="mt-5 max-w-xl leading-relaxed text-muted">
            From backend .NET to modern React frontends, I design and build custom applications,
            e-commerce and AI-powered automation through Zeration Ltd.
          </motion.p>

          <motion.p {...fade(0.4)} className="mt-6 flex items-center gap-1.5 font-mono text-xs text-dim">
            <MapPin size={13} /> Gloucester, UK
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-strong hover:text-white"
            >
              View my work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-line px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/60 hover:bg-surface"
            >
              Get in touch
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Home;
