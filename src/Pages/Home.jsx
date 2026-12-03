import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

// Typed-role effect — same word list as the live site.
function TypedRole() {
  const ref = useRef(null);

  useEffect(() => {
    const words = ['Developer', 'Problem Solver', 'C# Engineer', 'Builder'];
    let wi = 0, ci = 0, deleting = false;
    const el = ref.current;
    if (!el) return;
    let timeoutId;

    const tick = () => {
      const word = words[wi % words.length];
      el.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ++ci);

      if (!deleting && ci === word.length) {
        deleting = true;
        timeoutId = setTimeout(tick, 1400);
        return;
      }
      if (deleting && ci === 0) {
        deleting = false;
        wi++;
      }
      timeoutId = setTimeout(tick, deleting ? 55 : 90);
    };
    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <span className="inline-flex items-baseline">
      <span ref={ref} className="font-semibold text-fg" />
      <span className="animate-pulse text-accent">|</span>
    </span>
  );
}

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
            Portfolio
          </motion.p>

          <motion.h1 {...fade(0.15)} className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-accent">Vitor</span>
          </motion.h1>

          <motion.p {...fade(0.25)} className="mt-4 text-xl text-fg/90 sm:text-2xl">
            <TypedRole />
          </motion.p>

          <motion.p {...fade(0.35)} className="mt-4 font-mono text-sm text-dim">
            Junior C# Developer · Gloucester, UK
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-strong hover:text-white"
            >
              View My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg border border-line px-6 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/60 hover:bg-surface"
            >
              Let&apos;s Connect
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Home;
