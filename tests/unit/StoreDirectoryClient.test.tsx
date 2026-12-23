import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SAMPLE_STORES } from '@/data/stores';
import { StoreDirectoryClient } from '@/components/StoreDirectoryClient';

describe('StoreDirectoryClient', () => {
  it('renders both sample stores with labelled search and filter controls', () => {
    render(<StoreDirectoryClient stores={SAMPLE_STORES} />);

    expect(screen.getByLabelText(/search by store name or area/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/filter by local area/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
    expect(screen.getAllByText('Sample Store')).toHaveLength(2);
    expect(screen.getByText(/showing 2 of 2 sample stores/i)).toBeInTheDocument();
  });

  it('filters stores by search query and resets via empty search state', () => {
    render(<StoreDirectoryClient stores={SAMPLE_STORES} />);

    const searchInput = screen.getByLabelText(/search by store name or area/i);
    fireEvent.change(searchInput, { target: { value: 'Demo Market B' } });

    expect(screen.queryByRole('heading', { name: 'Demo Market A' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
    expect(screen.getByText(/showing 1 of 2 sample stores/i)).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'nonexistent-branch' } });

    expect(
      screen.getByRole('heading', { name: /no matching sample stores found/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /show all sample stores/i }));

    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Demo Market B' })).toBeInTheDocument();
  });

  it('filters stores by local area dropdown', () => {
    render(<StoreDirectoryClient stores={SAMPLE_STORES} />);

    const areaSelect = screen.getByLabelText(/filter by local area/i);
    fireEvent.change(areaSelect, { target: { value: 'Sample Area — North' } });

    expect(screen.getByRole('heading', { name: 'Demo Market A' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Demo Market B' })).not.toBeInTheDocument();
  });
});
