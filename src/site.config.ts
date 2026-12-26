export type SocialLink = { label: string; url: string };

export type SiteConfig = {
  brand: { name: string; descriptor: string; markLabel: string };
  contact: { email: string; ctaLabel: string; socials: SocialLink[] };
  availability: { status: string; location: string };
  domain: string;
};

export const siteConfig: SiteConfig = {
  brand: {
    name: '',
    descriptor: 'Full-stack developer',
    markLabel: 'Home',
  },
  contact: {
    email: 'hello@example.com',
    ctaLabel: 'Start a project',
    socials: [
      { label: 'GitHub', url: '' },
      { label: 'LinkedIn', url: '' },
    ],
  },
  availability: {
    status: 'Available for new projects',
    location: 'Remote, worldwide',
  },
  domain: '',
};
