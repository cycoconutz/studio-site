import { describe, expect, it } from 'vitest';
import { siteConfig } from './site.config';

describe('siteConfig', () => {
  it('ships unbranded with placeholder contact details', () => {
    expect(siteConfig.brand.name).toBe('');
    expect(siteConfig.brand.descriptor).toBe('Full-stack developer');
    expect(siteConfig.contact.email).toBe('hello@example.com');
    expect(siteConfig.contact.socials.every((social) => social.url === '')).toBe(true);
    expect(siteConfig.domain).toBe('');
    expect(siteConfig.availability.status).toBe('Available for new projects');
  });
});
