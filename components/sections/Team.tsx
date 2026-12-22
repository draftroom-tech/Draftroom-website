import { TEAM } from '@/lib/content';

export function Team() {
  return (
    <section id="team" className="gutter band border-t border-line">
      <h2 className="heading rise">
        Meet the <span className="text-accent">Visionaries</span>
      </h2>
      <div className="mt-9 grid gap-14 md:mt-12 md:grid-cols-2 md:gap-x-[clamp(24px,8vw,128px)]">
        {TEAM.map((person, i) => (
          <figure key={person.name} className={i ? 'md:mt-24' : ''}>
            <img
              src={`${person.photo}-960.webp`}
              srcSet={`${person.photo}-560.webp 560w, ${person.photo}-960.webp 960w`}
              sizes="(min-width: 768px) 42vw, 92vw"
              width={960}
              height={1440}
              alt={`${person.name}, ${person.role} at Draftroom`}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <blockquote className="mt-7 text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.2] font-medium tracking-[-0.02em] text-balance">
              “{person.quote}”
            </blockquote>
            <figcaption className="mt-5 border-t border-line pt-4">
              <span className="subheading block">{person.name}</span>
              <span className="mt-2 block text-muted">{person.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
