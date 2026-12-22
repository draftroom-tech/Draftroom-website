import { CONTACT, SERVICES, SITE, TEAM } from './content';

const studio = { '@id': `${SITE.url}/#studio` };
const image = { '@type': 'ImageObject', url: SITE.url + SITE.share.url, width: SITE.share.width, height: SITE.share.height };
const [founder, ...team] = TEAM.map((p) => ({
  '@type': 'Person',
  name: p.name,
  jobTitle: p.role,
  image: `${SITE.url}${p.photo}-960.webp`,
  worksFor: studio,
}));

/** Structured data for search engines and AI assistants. Only facts that are also on the page. */
export const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      ...studio,
      name: SITE.name,
      description: SITE.description,
      url: `${SITE.url}/`,
      logo: { '@type': 'ImageObject', url: `${SITE.url}/brand/draftroom-square.png`, width: 600, height: 600 },
      image,
      email: CONTACT.email.label,
      telephone: CONTACT.phone.href.replace('tel:', ''),
      address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
      founder,
      employee: team,
      sameAs: [CONTACT.instagram.href],
      knowsAbout: ['Video editing', 'Vlog editing', 'Reels editing', 'Brand films', 'Video production', 'Social media management', 'Digital marketing'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: SERVICES.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.body, provider: studio },
        })),
      },
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: SITE.name, url: `${SITE.url}/`, inLanguage: 'en-IN', publisher: studio },
    {
      '@type': 'WebPage',
      '@id': `${SITE.url}/#page`,
      url: `${SITE.url}/`,
      name: SITE.title,
      description: SITE.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${SITE.url}/#website` },
      about: studio,
      primaryImageOfPage: image,
    },
  ],
};
