import { lazy, Suspense, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Nav } from './Components/Nav';
import { Home } from './Pages/Home';
import { About } from './Pages/About';
import { Projects } from './Pages/Projects';
import { Contact } from './Pages/Contact';
import { HeroMotion } from './Components/HeroMotion';

// Three.js + GSAP are only needed for the hero visual; load them after first paint.
const ServerScene = lazy(() => import('./Components/ServerScene'));

// Skip the WebGL hero on small screens and Save-Data connections; the CSS backdrop stands alone.
// Mount it after first paint (idle) so it never competes with initial render.
function useShowScene() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 640px)').matches;
    const saveData = navigator.connection?.saveData === true;
    if (!wide || saveData) return;
    const ric = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = ric(() => setShow(true));
    return () => cancel(id);
  }, []);
  return show;
}

export default function Portfolio() {
  const showScene = useShowScene();
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-ink text-fg">
        <HeroMotion />
        <div className="backdrop-grid pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden="true" />
        <div className="backdrop-glow pointer-events-none absolute inset-x-0 top-0 h-[900px]" aria-hidden="true" />

        <Nav />

        <main className="relative">
          <Home
            visual={
              showScene && (
                <Suspense fallback={null}>
                  <ServerScene />
                </Suspense>
              )
            }
          />
          <About />
          <Projects />
          <Contact />
        </main>

        <footer className="relative border-t border-line py-8 text-center font-mono text-xs text-dim">
          © {new Date().getFullYear()} Vitor Zezere · Built with React, Three.js &amp; GSAP
        </footer>
      </div>
    </MotionConfig>
  );
}
