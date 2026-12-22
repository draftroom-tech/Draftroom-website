import { ABOUT, CONTACT, GOVERNMENT, LONG_FORM, SERVICES, SHORT_FORM, SITE, TEAM } from '@/lib/content';

export const dynamic = 'force-static';

/** Plain summary of the studio for AI assistants, built from the same content as the page. */
export function GET() {
  const text = `# ${SITE.name}

> ${SITE.description}

${ABOUT.statement}

${ABOUT.partners}

## Services

${SERVICES.map((s) => `* **${s.title}**: ${s.body}`).join('\n')}

## Work

The website shows ${SHORT_FORM.length} short form videos (reels, ads and hooks), ${LONG_FORM.length} long form videos (vlogs, reviews and explainers) and ${GOVERNMENT.length} government projects: ${GOVERNMENT.map((c) => c.title).join(', ')}.

## Team

${TEAM.map((p) => `* ${p.name}, ${p.role}`).join('\n')}

## Contact

* Website: ${SITE.url}/
* Email: ${CONTACT.email.label}
* Phone: ${CONTACT.phone.label}
* Instagram: ${CONTACT.instagram.href}
* Location: Hyderabad, India
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
