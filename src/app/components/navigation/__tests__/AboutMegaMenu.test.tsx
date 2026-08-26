import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import { AboutMegaMenu, ABOUT_MEGA_MENU_DATA } from '../AboutMegaMenu';

describe('AboutMegaMenu Component', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('does not render when isOpen is false', () => {
    renderWithRouter(<AboutMegaMenu isOpen={false} onClose={() => {}} />);
    expect(screen.queryByLabelText('About Corporate Mega Menu')).not.toBeInTheDocument();
  });

  it('renders enterprise mega menu with 6 categories, CAMA callout, search bar, and close button when isOpen is true', () => {
    const handleClose = vi.fn();
    renderWithRouter(<AboutMegaMenu isOpen={true} onClose={handleClose} />);

    expect(screen.getByLabelText('About Corporate Mega Menu')).toBeInTheDocument();
    expect(screen.getByText('INFORTECHMATICS HUB')).toBeInTheDocument();
    expect(screen.getByText('Registered CAMA Enterprise (BN: 8545618)')).toBeInTheDocument();
    expect(screen.getByText('Explore Corporate Credentials / CAC')).toBeInTheDocument();

    // Check all 6 category titles
    ABOUT_MEGA_MENU_DATA.forEach((col) => {
      expect(screen.getByText(col.title)).toBeInTheDocument();
    });

    // Check bottom search bar
    expect(screen.getByText('Find exactly what you need:')).toBeInTheDocument();

    // Check close button click
    const closeBtn = screen.getByLabelText('Close About Mega Menu');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('filters items in real-time when typing in search bar', () => {
    renderWithRouter(<AboutMegaMenu isOpen={true} onClose={() => {}} />);

    const searchInput = screen.getByPlaceholderText('Search company, methods, awards...');
    fireEvent.change(searchInput, { target: { value: 'CAC Certification' } });

    expect(screen.getByText('CAC Certification')).toBeInTheDocument();
    expect(screen.queryByText('Sustainability Policy')).not.toBeInTheDocument();
  });
});
