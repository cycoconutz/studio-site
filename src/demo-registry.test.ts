import { describe, expect, it } from 'vitest';
import { demoComponents, demos, getAdjacentDemos, getDemo } from './demo-registry';

describe('demo registry', () => {
  it('has eight demos in the pinned order with unique slugs and complete metadata', () => {
    expect(demos.map((demo) => demo.slug)).toEqual([
      'atlas',
      'pulse',
      'north-supply',
      'saffron',
      'mono',
      'relay',
      'fieldnote',
      'tempo',
    ]);
    expect(new Set(demos.map((demo) => demo.slug)).size).toBe(8);
    for (const demo of demos) {
      expect(demo.name.trim()).not.toBe('');
      expect(demo.tagline.trim()).not.toBe('');
      expect(demo.service.trim()).not.toBe('');
    }
  });

  it('finds demos by slug', () => {
    expect(getDemo('pulse')?.name).toBe('Pulse');
    expect(getDemo('north-supply')?.name).toBe('North Supply');
    expect(getDemo('nope')).toBeUndefined();
  });

  it('returns adjacent demos with null ends', () => {
    expect(getAdjacentDemos('atlas')).toMatchObject({ prev: null, next: { name: 'Pulse' } });
    expect(getAdjacentDemos('pulse')).toMatchObject({
      prev: { name: 'Atlas' },
      next: { name: 'North Supply' },
    });
    expect(getAdjacentDemos('tempo')).toMatchObject({
      prev: { name: 'Fieldnote' },
      next: null,
    });
    expect(getAdjacentDemos('unknown')).toEqual({ prev: null, next: null });
  });

  it('keys lazy components by slug', () => {
    expect(Object.keys(demoComponents).sort()).toEqual(demos.map((demo) => demo.slug).sort());
    for (const component of Object.values(demoComponents)) {
      expect(component).toBeTruthy();
    }
  });
});
