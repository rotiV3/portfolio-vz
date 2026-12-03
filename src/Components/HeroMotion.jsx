import { useEffect, useRef, useState } from 'react';

/**
 * Subtle looping motion-graphic background for the hero area (Higgsfield-generated,
 * ffmpeg-compressed to ~70KB h264, no audio).
 * - Skips entirely under prefers-reduced-motion or Save-Data: the static poster frame
 *   (and the existing CSS grid/glow backdrop) stand alone, no <video> element is mounted.
 * - Mounts after idle so it never competes with first paint/LCP.
 * - Pauses via IntersectionObserver once it scrolls out of view.
 */
export function HeroMotion() {
  const [enabled, setEnabled] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection?.saveData === true;
    if (reduced || saveData) return;
    const ric = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = ric(() => setEnabled(true));
    return () => cancel(id);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  return (
    <div className="hero-motion pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden" aria-hidden="true">
      {/* Static poster shows immediately and stays as the fallback under reduced-motion/Save-Data */}
      <img src="/hero-poster.jpg" alt="" className="h-full w-full object-cover opacity-50" />
      {enabled && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          poster="/hero-poster.jpg"
        >
          <source src="/hero-loop.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}

export default HeroMotion;
