import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProcessTimeline from './ProcessTimeline';

describe('ProcessTimeline', () => {
  it('renders the four process steps in order', () => {
    const { container } = render(<ProcessTimeline />);
    const steps = ['Discover', 'Design', 'Build', 'Launch and grow'];
    steps.forEach((step) => {
      expect(screen.getByRole('heading', { level: 3, name: step })).toBeInTheDocument();
    });
    expect(container.querySelectorAll('.process-step')).toHaveLength(4);
  });
});
