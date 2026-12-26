import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutSpec from './AboutSpec';

describe('AboutSpec', () => {
  it('renders capabilities and working principles', () => {
    render(<AboutSpec />);
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'One developer from brief to launch.'
    );
    expect(screen.getByText('Front-end')).toBeInTheDocument();
    expect(screen.getByText('Back-end')).toBeInTheDocument();
    expect(screen.getByText('Data')).toBeInTheDocument();
    expect(screen.getByText('Quality')).toBeInTheDocument();
    expect(screen.getByText('Delivery')).toBeInTheDocument();
    expect(screen.getByText(/Show working software early/)).toBeInTheDocument();
  });
});
