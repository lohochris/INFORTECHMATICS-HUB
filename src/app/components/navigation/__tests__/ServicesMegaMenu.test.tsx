import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import { ServicesMegaMenu, SERVICES_MEGA_MENU_DATA } from '../ServicesMegaMenu';

describe('ServicesMegaMenu Component', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('does not render when isOpen is false', () => {
    renderWithRouter(<ServicesMegaMenu isOpen={false} onClose={() => {}} />);
    expect(screen.queryByLabelText('Services Corporate Mega Menu')).not.toBeInTheDocument();
  });

  it('renders enterprise services mega menu with 6 pillars, value callout, search bar, and close button when isOpen is true', () => {
    const handleClose = vi.fn();
    renderWithRouter(<ServicesMegaMenu isOpen={true} onClose={handleClose} />);

    expect(screen.getByLabelText('Services Corporate Mega Menu')).toBeInTheDocument();
    expect(screen.getByText('High-Stakes Systems Architecture')).toBeInTheDocument();
    expect(screen.getByText('Request Technical Consultation')).toBeInTheDocument();

    // Check all 5 pillar titles
    SERVICES_MEGA_MENU_DATA.forEach((pillar) => {
      expect(screen.getByText(pillar.title)).toBeInTheDocument();
    });

    // Check bottom search bar
    expect(screen.getByText('Search service capabilities or technology competencies...')).toBeInTheDocument();

    // Check close button click
    const closeBtn = screen.getByLabelText('Close Services Mega Menu');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('filters service items in real-time when typing in search bar', () => {
    renderWithRouter(<ServicesMegaMenu isOpen={true} onClose={() => {}} />);

    const searchInput = screen.getByPlaceholderText('e.g. Fintech, Healthcare, RPA, UI/UX...');
    fireEvent.change(searchInput, { target: { value: 'Cybersecurity' } });

    expect(screen.getByText('Cybersecurity')).toBeInTheDocument();
    expect(screen.queryByText('Database Development')).not.toBeInTheDocument();
  });
});
