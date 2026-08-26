import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrandLogo } from '../BrandLogo';

describe('BrandLogo Component', () => {
  it('renders corporate brand monogram text correctly', () => {
    render(<BrandLogo showWordmark={true} />);
    expect(screen.getByText('INFORTECHMATICS')).toBeInTheDocument();
    expect(screen.getByText('HUB')).toBeInTheDocument();
    expect(screen.getByText('Digital Systems')).toBeInTheDocument();
  });

  it('renders SVG emblem with brand color tokens', () => {
    const { container } = render(<BrandLogo size="md" variant="light" />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute('width', '42');

    // Verify outer ring green fill/stroke token (#0B5D34)
    const circles = container.querySelectorAll('circle');
    expect(circles.length).toBeGreaterThanOrEqual(2);
    expect(circles[0]).toHaveAttribute('stroke', '#0B5D34');
    expect(circles[1]).toHaveAttribute('stroke', '#C0392B');
  });

  it('supports dark variant styling', () => {
    render(<BrandLogo variant="dark" />);
    const greenText = screen.getByText('INFORTECHMATICS');
    expect(greenText).toHaveClass('text-white');
  });
});
