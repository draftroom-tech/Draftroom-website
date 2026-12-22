import { TESTIMONIALS } from '@/lib/content';
import { ClipCard } from '../ui/ClipCard';
import { Arrow } from '../ui/Icons';

export function Clients() {
  const [lead, ...rest] = TESTIMONIALS;
  return (
    <section id="clients" className="gutter band border-t border-line">
      <h2 className="heading rise">
        What Our Clients <br />
        <span className="text-accent">Have to Say</span>
      </h2>
      <div className="mt-9 grid gap-3 md:mt-12 lg:grid-cols-[2fr_1fr]">
        <ClipCard clip={lead} sizes="(min-width: 1024px) 64vw, 92vw" className="w-full" />
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:content-between">
          {rest.map((clip) => (
            <ClipCard key={clip.id} clip={clip} sizes="(min-width: 1024px) 31vw, 46vw" className="w-full" />
          ))}
        </div>
      </div>
      <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-lg text-balance text-muted">Real stories from real creators who trust us with their vision.</p>
        <a href="#contact" className="btn">
          Start your project <Arrow />
        </a>
      </div>
    </section>
  );
}
