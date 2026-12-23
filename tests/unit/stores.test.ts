import { describe, expect, it } from 'vitest';
import { DEPARTMENTS } from '@/data/departments';
import { FOOTER_NAV, PRIMARY_NAV } from '@/data/site';
import { SAMPLE_STORES } from '@/data/stores';
import { ALL_AREAS_VALUE, filterStores, getUniqueAreas } from '@/lib/stores';

describe('store directory helpers and static data invariants', () => {
  it('extracts unique areas in order', () => {
    expect(getUniqueAreas(SAMPLE_STORES)).toEqual([
      'Sample Area — North',
      'Sample Area — South',
    ]);
  });

  it('returns all sample stores when query is empty and area is all', () => {
    expect(filterStores(SAMPLE_STORES, '', ALL_AREAS_VALUE)).toHaveLength(2);
    expect(filterStores(SAMPLE_STORES, '   ', '')).toHaveLength(2);
  });

  it('filters stores case-insensitively by store name', () => {
    const result = filterStores(SAMPLE_STORES, '  demo market a ', ALL_AREAS_VALUE);
    expect(result.map((s) => s.id)).toEqual(['demo-market-a']);
  });

  it('filters stores by area selection', () => {
    const result = filterStores(SAMPLE_STORES, '', 'Sample Area — South');
    expect(result.map((s) => s.id)).toEqual(['demo-market-b']);
  });

  it('returns empty array when search and area do not match together', () => {
    const result = filterStores(SAMPLE_STORES, 'Demo Market A', 'Sample Area — South');
    expect(result).toEqual([]);
  });

  it('defines the exact six approved core departments', () => {
    expect(DEPARTMENTS.map((d) => d.name)).toEqual([
      'Produce',
      'Rice and pulses',
      'Dairy',
      'Cooking essentials',
      'Snacks',
      'Home care',
    ]);
  });

  it('marks fictional sample stores explicitly and keeps unverified details null', () => {
    expect(SAMPLE_STORES.map((s) => s.name)).toEqual([
      'Demo Market A',
      'Demo Market B',
    ]);
    for (const store of SAMPLE_STORES) {
      expect(store.isSample).toBe(true);
      expect(store.address).toBeNull();
      expect(store.openingHours).toBeNull();
      expect(store.facilities).toBeNull();
      expect(store.directionsUrl).toBeNull();
    }
  });

  it('defines six primary and six footer navigation links', () => {
    expect(PRIMARY_NAV.map((n) => n.label)).toEqual([
      'Home',
      'Departments',
      'Experience',
      'Stores',
      'About',
      'Contact',
    ]);
    expect(FOOTER_NAV.map((n) => n.label)).toEqual([
      'About',
      'Departments',
      'Experience',
      'Stores',
      'Contact',
      'Privacy',
    ]);
  });
});
