import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Contact, sanitizeInput } from '../Contact';

describe('Contact Component & Validation Engine', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    if (typeof window !== 'undefined') {
      window.scrollTo = vi.fn();
    }
  });

  const renderContact = (initialEntries = ['/contact']) => {
    return render(
      <MemoryRouter initialEntries={initialEntries}>
        <Routes>
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </MemoryRouter>
    );
  };

  it('sanitizes input strings correctly to prevent XSS payloads', () => {
    const dangerousInput = '<script>alert("xss")</script>';
    const sanitized = sanitizeInput(dangerousInput);
    expect(sanitized).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
  });

  it('shows validation errors when submitting empty required fields', async () => {
    renderContact();

    const submitButton = screen.getByText('Send Project Request');
    fireEvent.click(submitButton);

    expect(await screen.findByText('Full name is required')).toBeInTheDocument();
    expect(screen.getByText('Work email is required')).toBeInTheDocument();
    expect(screen.getByText('Company or organization name is required')).toBeInTheDocument();
    expect(screen.getByText('Project scope details are required')).toBeInTheDocument();
  });

  it('transitions state machine to success upon valid form submission', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    } as Response);

    renderContact();

    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Dr. Christopher Loho' },
    });
    fireEvent.change(screen.getByLabelText(/Work Email/i), {
      target: { value: 'loho@infortechmatics.com' },
    });
    fireEvent.change(screen.getByLabelText(/Company \/ Organization/i), {
      target: { value: 'INFORTECHMATICS HUB' },
    });
    fireEvent.change(screen.getByLabelText(/Project Requirements \/ Architecture Description/i), {
      target: { value: 'Enterprise software architecture audit and feasibility sprint.' },
    });

    const submitButton = screen.getByText('Send Project Request');
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Project Request Transmitted')).toBeInTheDocument();
    });
  });

  it('configures preset intent category when mode query param is audit', () => {
    renderContact(['/contact?mode=audit']);

    expect(screen.getByText('Preset Intent: Architecture & Feasibility Audit')).toBeInTheDocument();
  });
});
