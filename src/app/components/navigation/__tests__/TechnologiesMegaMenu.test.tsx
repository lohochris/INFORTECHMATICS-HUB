import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, it, expect, vi } from 'vitest';
import { TechnologiesMegaMenu, TECHNOLOGIES_MEGA_MENU_DATA } from '../TechnologiesMegaMenu';

describe('TechnologiesMegaMenu Component', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('does not render when isOpen is false', () => {
    renderWithRouter(<TechnologiesMegaMenu isOpen={false} onClose={() => {}} />);
    expect(screen.queryByLabelText('Technologies Corporate Mega Menu')).not.toBeInTheDocument();
  });

  it('renders enterprise technologies mega menu with 4 categories, callout banner, search bar, and close button when isOpen is true', () => {
    const handleClose = vi.fn();
    renderWithRouter(<TechnologiesMegaMenu isOpen={true} onClose={handleClose} />);

    expect(screen.getByLabelText('Technologies Corporate Mega Menu')).toBeInTheDocument();
    expect(screen.getByText('Full-Stack & Advanced Computing')).toBeInTheDocument();
    expect(screen.getByText('Hire Dedicated Tech Squads')).toBeInTheDocument();

    // Check all 4 category titles
    TECHNOLOGIES_MEGA_MENU_DATA.forEach((category) => {
      expect(screen.getByText(category.title)).toBeInTheDocument();
    });

    // Check bottom search bar
    expect(screen.getByText('Search programming languages, frameworks, or cloud platforms...')).toBeInTheDocument();

    // Check close button click
    const closeBtn = screen.getByLabelText('Close Technologies Mega Menu');
    fireEvent.click(closeBtn);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('filters tech items in real-time when typing in search bar', () => {
    renderWithRouter(<TechnologiesMegaMenu isOpen={true} onClose={() => {}} />);

    const searchInput = screen.getByPlaceholderText('e.g. Python, Quantum, AWS, React, Autonomous...');
    fireEvent.change(searchInput, { target: { value: 'Python' } });

    expect(screen.getByText('Python (FastAPI, Django, Flask)')).toBeInTheDocument();
    expect(screen.queryByText('ServiceNow®')).not.toBeInTheDocument();
  });
});
