'use client';

import { useEffect, useRef } from 'react';
import { CONTACT, NAV } from '@/lib/content';
import { Close } from './ui/Icons';

export function Navbar() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // Turning a phone or widening the window past the menu's breakpoint closes it.
  useEffect(() => {
    const wide = matchMedia('(min-width: 768px)');
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const logo = <img src="/brand/draftroom-word.webp" alt="Draftroom" width={352} height={27} className="h-auto w-[148px] md:w-[176px]" />;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="nav-bg absolute inset-0 border-b border-line bg-ink" />
      <div className="gutter relative flex h-(--nav) items-center justify-between gap-6">
        <a href="#top" className="py-3">
          {logo}
        </a>
        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {NAV.slice(0, -1).map((item) => (
            <a key={item.href} href={item.href} className="py-3 text-[15px] font-medium transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
          <a href="#contact" className="btn min-h-11! px-5! text-[15px]">
            Contact
          </a>
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} className="-mr-3 min-h-12 px-3 font-medium md:hidden" aria-haspopup="dialog">
          Menu
        </button>
      </div>
      <div className="nav-progress absolute inset-x-0 bottom-0 h-0.5 bg-accent" aria-hidden />

      <dialog ref={menu} aria-label="Menu">
        <div className="gutter flex h-full flex-col pb-8">
          <div className="flex h-(--nav) flex-none items-center justify-between">
            {logo}
            <button type="button" onClick={close} className="-mr-3 grid size-12 place-items-center" aria-label="Close menu">
              <Close />
            </button>
          </div>
          <nav aria-label="Menu" className="flex flex-1 flex-col justify-center">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={close} className="border-b border-line py-5 font-display text-[clamp(1.6rem,8.5vw,2.75rem)] leading-none uppercase active:text-accent">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-1">
            {Object.values(CONTACT).map((c) => (
              <a key={c.href} href={c.href} className="py-2 text-muted">
                {c.label}
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </header>
  );
}
