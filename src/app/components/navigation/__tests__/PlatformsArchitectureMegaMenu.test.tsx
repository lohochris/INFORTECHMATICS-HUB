import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import { PlatformsArchitectureMegaMenu, PLATFORMS_ARCHITECTURE_DATA } from '../PlatformsArchitectureMegaMenu';

describe('PlatformsArchitectureMegaMenu Component', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('does not render when isOpen is false', () => {
    renderWithRouter(<PlatformsArchitectureMegaMenu isOpen={false} onClose={() => {}} />);
    expect(screen.queryByLabelText('Platforms and Architecture Corporate Mega Menu')).not.toBeInTheDocument();
  });

  it('renders enterprise platforms & architecture mega menu with 4 sections, callout banner, search bar, and close button when isOpen is true', () => {
    const handleClose = vi.fn();
    renderWithRouter(<PlatformsArchitectureMegaMenu isOpen={true} onClose={handleClose} />);

    expect(screen.getByLabelText('Platforms and Architecture Corporate Mega Menu')).toBeInTheDocument();
    expect(screen.getByText('Proprietary Software & Engineered Frameworks')).toBeInTheDocument();
    expect(screen.getByText('Request Custom Platform Architecture')).toBeInTheDocument();

    // Check all 4 section titles
    PLATFORMS_ARCHITECTURE_DATA.forEach((sec) => {
      expect(screen.getByText(sec.title)).toBeInTheDocument();
    });

    // Check bottom search bar
    expect(screen.getByText('Search platforms, architectural blueprints, or delivery frameworks...')).toBeInTheDocument();

    // Check close button click
    const closeBtn = screen.getByLabelText('Close Platforms Mega Menu');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('filters live platforms and internal items in real-time when typing in search bar', () => {
    renderWithRouter(<PlatformsArchitectureMegaMenu isOpen={true} onClose={() => {}} />);

    const searchInput = screen.getByPlaceholderText('e.g. MediFlow, Footprint, Zero-Trust, FBSC...');
    fireEvent.change(searchInput, { target: { value: 'MediFlow' } });

    expect(screen.getByText('MediFlow')).toBeInTheDocument();
    expect(screen.queryByText('SUNMAC System')).not.toBeInTheDocument();
  });
});
