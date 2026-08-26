import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, it, expect } from 'vitest';
import { Navbar } from '../Navbar';

describe('Navbar Component', () => {
  const renderNavbar = () => {
    return render(
      <BrowserRouter>
        <Navbar />
      </BrowserRouter>
    );
  };

  it('renders enterprise desktop navigation links: Services, Technologies, Platforms & Architecture, About, Blog, and primary Contact Us CTA button', () => {
    renderNavbar();
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Technologies')).toBeInTheDocument();
    expect(screen.getByText('Platforms & Architecture')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();

    const ctaButtons = screen.getAllByText('Contact Us');
    expect(ctaButtons.length).toBeGreaterThan(0);
  });

  it('opens desktop Platforms & Architecture Mega-Menu when Platforms trigger button is clicked', () => {
    renderNavbar();
    const platformsTrigger = screen.getByLabelText('Toggle Platforms and Architecture Menu');

    expect(screen.queryByLabelText('Platforms and Architecture Corporate Mega Menu')).not.toBeInTheDocument();

    fireEvent.click(platformsTrigger);
    expect(screen.getByLabelText('Platforms and Architecture Corporate Mega Menu')).toBeInTheDocument();
    expect(screen.getByText('Proprietary Software & Engineered Frameworks')).toBeInTheDocument();
  });

  it('opens desktop Technologies Mega-Menu when Technologies trigger button is clicked', () => {
    renderNavbar();
    const techTrigger = screen.getByLabelText('Toggle Technologies Menu');

    expect(screen.queryByLabelText('Technologies Corporate Mega Menu')).not.toBeInTheDocument();

    fireEvent.click(techTrigger);
    expect(screen.getByLabelText('Technologies Corporate Mega Menu')).toBeInTheDocument();
  });

  it('toggles mobile drawer menu and expands Platforms accordion', () => {
    renderNavbar();

    const menuButton = screen.getByLabelText('Open navigation menu');
    expect(menuButton).toBeInTheDocument();

    fireEvent.click(menuButton);
    expect(screen.getByLabelText('Close menu')).toBeInTheDocument();

    const mobilePlatformsButton = screen.getByText('PLATFORMS & ARCHITECTURE');
    fireEvent.click(mobilePlatformsButton);

    expect(screen.getByText('Footprint Manager ↗')).toBeInTheDocument();
  });
});
