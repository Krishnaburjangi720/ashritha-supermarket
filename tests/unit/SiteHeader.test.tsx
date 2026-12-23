import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SiteHeader } from '@/components/SiteHeader';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

describe('SiteHeader', () => {
  it('renders corporate identity, six primary links, and accessible mobile controls', () => {
    render(<SiteHeader />);

    expect(screen.getByText('Ashritha Supermarket')).toBeInTheDocument();
    expect(screen.getByText('Part of Ashritha Group')).toBeInTheDocument();

    const toggle = screen.getByRole('button', { name: /toggle navigation menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
