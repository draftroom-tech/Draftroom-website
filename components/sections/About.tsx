import type { CSSProperties } from 'react';
import { ABOUT } from '@/lib/content';

const STATEMENT = ABOUT.statement.split(' ');
const [before, after] = ABOUT.partners.split(ABOUT.reach);

export function About() {
  return (
    <section id="about" className="gutter pt-(--band)">
      <h2 className="heading rise">
        The Studio <br />
        <span className="text-accent">Behind the Vision</span>
      </h2>
      <p className="words mt-9 text-[clamp(1.7rem,4.1vw,3.75rem)] leading-[1.14] font-medium tracking-[-0.03em] text-balance md:mt-12">
        {STATEMENT.map((word, i) => (
          <span key={i} style={{ '--i': (i / STATEMENT.length).toFixed(3) } as CSSProperties}>
            {word}{' '}
          </span>
        ))}
      </p>
      <div className="mt-10 grid gap-8 border-t border-line py-10 md:mt-14 md:grid-cols-12 md:items-center md:py-14">
        <p className="rise text-lg text-muted md:col-span-6">
          {before}
          <strong className="font-semibold text-fg">{ABOUT.reach}</strong>
          {after}
        </p>
        <blockquote className="rise text-xl leading-snug font-medium md:col-span-5 md:col-start-8 md:text-2xl">
          “We believe in stories that move, emotionally and visually.”
        </blockquote>
      </div>
    </section>
  );
}
