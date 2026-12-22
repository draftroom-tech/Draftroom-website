import type { MetadataRoute } from 'next';
import { GOVERNMENT, LONG_FORM, SHORT_FORM, SITE, TEAM } from '@/lib/content';
import { poster } from '@/lib/posters';

export default function sitemap(): MetadataRoute.Sitemap {
  const pictures = [
    SITE.share.url,
    ...TEAM.map((p) => `${p.photo}-960.webp`),
    ...[...SHORT_FORM, ...LONG_FORM, ...GOVERNMENT].map((clip) => poster(clip).src),
  ].filter((src) => src.startsWith('/'));
  return [{ url: `${SITE.url}/`, lastModified: new Date(), images: pictures.map((src) => SITE.url + src) }];
}
