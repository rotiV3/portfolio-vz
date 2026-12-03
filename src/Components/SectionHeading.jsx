import { Reveal } from './Reveal';

export function SectionHeading({ index, label, title, intro }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-3">
        <span className="text-dim">{index}</span> / {label}
      </p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-fg">{title}</h2>
      {intro && <p className="mt-4 text-muted leading-relaxed">{intro}</p>}
    </Reveal>
  );
}

export default SectionHeading;
