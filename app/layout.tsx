import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { SITE } from '@/lib/content';
import { schema } from '@/lib/schema';
import './globals.css';

const akira = localFont({ src: './fonts/akira.woff2', variable: '--font-akira', display: 'swap', weight: '400' });
const inter = localFont({ src: './fonts/inter.woff2', variable: '--font-inter', display: 'swap', weight: '300 700' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_IN',
    title: SITE.title,
    description: SITE.description,
    url: '/',
    images: [{ ...SITE.share, type: 'image/jpeg' }],
  },
  twitter: { card: 'summary_large_image', title: SITE.title, description: SITE.description, images: [{ url: SITE.share.url, alt: SITE.share.alt }] },
};

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${akira.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
