import type { Metadata } from 'next';
import Link from 'next/link';
import { GridScan } from '@/components/GridScan';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 text-center">
      <GridScan />
      <h1 className="relative font-display text-[clamp(5rem,22vw,15rem)] leading-none">404</h1>
      <p className="relative mt-6 mb-10 text-xl">This page doesn&apos;t exist.</p>
      <Link href="/" className="btn relative">
        Return to home
      </Link>
    </main>
  );
}
