import { siteConfig } from '../site.config';

export default function StructuredData() {
  const socials = siteConfig.contact.socials.filter((social) => social.url.trim() !== '');
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteConfig.brand.name || siteConfig.brand.descriptor,
    description:
      'Independent full-stack developer offering web design, website builds, dashboards, SEO optimization and AI integration.',
    email: siteConfig.contact.email,
    areaServed: siteConfig.availability.location,
    ...(siteConfig.domain ? { url: siteConfig.domain } : {}),
    ...(socials.length > 0 ? { sameAs: socials.map((social) => social.url) } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
