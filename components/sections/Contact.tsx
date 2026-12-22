import { CONTACT } from '@/lib/content';
import { Arrow } from '../ui/Icons';

const ROWS = [
  { ...CONTACT.instagram, name: 'Instagram', note: 'Follow or drop a DM' },
  { ...CONTACT.email, name: 'Email', note: '' },
  { ...CONTACT.phone, name: 'Phone', note: '' },
];

export function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <h2 className="heading gutter rise pt-(--band) text-[clamp(1.6rem,6.2vw,5.6rem)]!">
        Let&apos;s Build Something <span className="text-accent">Cinematic</span>
      </h2>
      <ul className="mt-10 border-b border-line md:mt-14">
        {ROWS.map((row) => (
          <li key={row.name} className="border-t border-line">
            <a
              href={row.href}
              {...(row.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              className="nudge gutter group grid min-h-24 items-center gap-x-8 gap-y-1 py-6 transition-colors duration-300 hover:bg-accent hover:text-on-accent focus-visible:bg-accent focus-visible:text-on-accent md:grid-cols-[1fr_2fr_auto] md:py-9"
            >
              <span className="text-muted transition-colors group-hover:text-on-accent group-focus-visible:text-on-accent">
                {row.name}
                {row.note && <span className="md:block"> <span className="md:hidden">· </span>{row.note}</span>}
              </span>
              <span className="text-[clamp(1.4rem,3.4vw,3rem)] leading-tight font-medium tracking-[-0.03em]">{row.label}</span>
              <Arrow className="hidden size-7 md:block" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
