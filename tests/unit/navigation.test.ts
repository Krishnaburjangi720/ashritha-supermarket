import { describe, expect, it } from 'vitest';
import { isNavLinkActive, normalizePathname } from '@/lib/navigation';

describe('navigation path helpers', () => {
  it('normalizes trailing slashes consistently', () => {
    expect(normalizePathname('/')).toBe('/');
    expect(normalizePathname(undefined)).toBe('/');
    expect(normalizePathname('/stores')).toBe('/stores/');
    expect(normalizePathname('/stores/')).toBe('/stores/');
  });

  it('matches active links accurately for home and inner routes', () => {
    expect(isNavLinkActive('/', '/')).toBe(true);
    expect(isNavLinkActive('/stores/', '/')).toBe(false);
    expect(isNavLinkActive('/departments', '/departments/')).toBe(true);
    expect(isNavLinkActive('/departments/', '/departments/')).toBe(true);
    expect(isNavLinkActive('/privacy/', '/contact/')).toBe(false);
  });
});
