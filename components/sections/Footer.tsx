import { NAV } from '@/lib/content';

export function Footer() {
  return (
    <footer className="gutter pt-12 pb-24 md:pt-16">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <a href="#top" className="self-start md:self-center">
          <img src="/brand/draftroom.webp" alt="Draftroom, back to top" width={800} height={62} loading="lazy" className="h-auto w-56 md:w-72" />
        </a>
        <nav aria-label="Footer" className="-mx-3 flex flex-wrap">
          {[{ label: 'Home', href: '#top' }, ...NAV].map((item) => (
            <a key={item.href} href={item.href} className="p-3 transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-7 text-sm text-muted lg:flex-row lg:items-center lg:justify-between">
        <p>&copy; {new Date().getFullYear()} Draftroom. All Rights Reserved.</p>
        <p className="flex items-center gap-2.5">
          Produced by
          <a href="https://thefoundrybyte.com" target="_blank" rel="noopener noreferrer" className="p-2">
            <img src="/brand/the-foundry-byte.svg" alt="The Foundry Byte" width={104} height={60} loading="lazy" className="h-15 w-auto" />
          </a>
        </p>
        <p>
          Directed &amp; developed by{' '}
          <a href="https://shoaibdev.framer.website" target="_blank" rel="noopener noreferrer" className="font-medium text-fg transition-colors hover:text-accent">
            Mohammed Shoaib Choudry
          </a>
        </p>
      </div>
    </footer>
  );
}
