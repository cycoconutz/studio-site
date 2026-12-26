import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import StructuredData from './StructuredData';
import { siteConfig } from '../site.config';

describe('StructuredData', () => {
  it('renders valid ProfessionalService JSON-LD without invented ratings or address', () => {
    const { container } = render(<StructuredData />);
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script?.textContent ?? '{}');
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('ProfessionalService');
    expect(data.name).toBe(siteConfig.brand.descriptor);
    expect(data.email).toBe(siteConfig.contact.email);
    expect(data.areaServed).toBe(siteConfig.availability.location);
    expect(data).not.toHaveProperty('aggregateRating');
    expect(data).not.toHaveProperty('address');
  });
});
