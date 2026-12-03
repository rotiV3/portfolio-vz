import { lazy, Suspense } from 'react';
import { MotionConfig } from 'motion/react';
import { Nav } from './Components/Nav';
import { Home } from './Pages/Home';
import { About } from './Pages/About';
import { Projects } from './Pages/Projects';
import { Contact } from './Pages/Contact';

// Three.js + GSAP are only needed for the hero visual; load them after first paint.
const ServerScene = lazy(() => import('./Components/ServerScene'));

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ink text-fg">
        <div className="backdrop-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden="true" />
        <div className="backdrop-glow pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden="true" />

        <Nav />

        <main className="relative">
          <Home
            visual={
              <Suspense fallback={null}>
                <ServerScene />
              </Suspense>
            }
          />
          <About />
          <Projects />
          <Contact />
        </main>

        <footer className="relative border-t border-line py-8 text-center font-mono text-xs text-dim">
          © {new Date().getFullYear()} Vitor Zezere · Zeration Ltd · Built with React, Three.js &amp; GSAP
        </footer>
      </div>
    </MotionConfig>
  );
}
