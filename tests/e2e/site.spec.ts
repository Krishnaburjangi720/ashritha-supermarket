import { expect, test } from '@playwright/test';

const ALL_ROUTES = [
  '/',
  '/departments/',
  '/experience/',
  '/stores/',
  '/about/',
  '/contact/',
  '/privacy/',
] as const;

const VIEWPORTS = [
  { name: 'mobile-small', width: 360, height: 780 },
  { name: 'mobile-standard', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;

test.describe('Ashritha Supermarket static brand site', () => {
  test('supports direct entry, page refresh, metadata, single H1, and image loading on every route', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    for (const route of ALL_ROUTES) {
      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `Status for ${route}`).toBe(200);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/Ashritha Supermarket/);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description?.trim().length ?? 0).toBeGreaterThan(20);

      // Verify all images loaded cleanly
      const brokenImages = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('img')).filter(
          (img) => !img.complete || img.naturalWidth === 0,
        ).length;
      });
      expect(brokenImages, `Broken images on ${route}`).toBe(0);

      // Verify refresh keeps working with HTTP 200
      const reloadResponse = await page.reload({ waitUntil: 'networkidle' });
      expect(reloadResponse?.status(), `Reload status for ${route}`).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
    }

    // Confirm zero localStorage or sessionStorage keys are written
    const storageCounts = await page.evaluate(() => ({
      local: window.localStorage.length,
      session: window.sessionStorage.length,
    }));
    expect(storageCounts.local).toBe(0);
    expect(storageCounts.session).toBe(0);
    expect(errors).toEqual([]);
  });

  test('navigates across all primary desktop links and footer links', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const primaryNav = page.getByRole('navigation', { name: 'Primary navigation' });
    const expectedPrimary = [
      { label: 'Departments', path: '/departments/' },
      { label: 'Experience', path: '/experience/' },
      { label: 'Stores', path: '/stores/' },
      { label: 'About', path: '/about/' },
      { label: 'Contact', path: '/contact/' },
      { label: 'Home', path: '/' },
    ];

    for (const item of expectedPrimary) {
      await primaryNav.getByRole('link', { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${item.path}$`));
      await expect(page.locator('h1')).toHaveCount(1);
    }

    const footerNav = page.getByRole('navigation', { name: 'Footer navigation' });
    await footerNav.getByRole('link', { name: 'Privacy', exact: true }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await expect(
      page.getByRole('heading', { name: 'Privacy Notice' }),
    ).toBeVisible();
  });

  test('supports accessible mobile navigation open/close, keyboard Escape, and visible Stores shortcut', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const header = page.locator('header');
    const storesShortcut = header.getByRole('link', { name: 'Stores', exact: true });
    await expect(storesShortcut).toBeVisible();

    const shortcutBox = await storesShortcut.boundingBox();
    expect(shortcutBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    const toggle = page.getByRole('button', { name: 'Toggle navigation menu' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    const toggleBox = await toggle.boundingBox();
    expect(toggleBox?.width ?? 0).toBeGreaterThanOrEqual(44);
    expect(toggleBox?.height ?? 0).toBeGreaterThanOrEqual(44);

    await toggle.focus();
    await page.keyboard.press('Enter');

    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const mobilePanel = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(mobilePanel).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(mobilePanel).toBeHidden();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();

    // Open again and click through to Stores
    await toggle.click();
    await mobilePanel.getByRole('link', { name: 'Departments', exact: true }).click();
    await expect(page).toHaveURL(/\/departments\/$/);
    await expect(mobilePanel).toBeHidden();
  });

  test('filters sample store directory by name and area and handles empty search state', async ({
    page,
  }) => {
    await page.goto('/stores/');

    await expect(page.getByTestId('store-card-demo-market-a')).toBeVisible();
    await expect(page.getByTestId('store-card-demo-market-b')).toBeVisible();

    const searchInput = page.getByLabel('Search by store name or area');
    const areaSelect = page.getByLabel('Filter by local area');

    await searchInput.fill('Demo Market B');
    await expect(page.getByTestId('store-card-demo-market-a')).toBeHidden();
    await expect(page.getByTestId('store-card-demo-market-b')).toBeVisible();
    await expect(page.getByText('Showing 1 of 2 sample stores')).toBeVisible();

    await page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(page.getByTestId('store-card-demo-market-a')).toBeVisible();
    await expect(page.getByTestId('store-card-demo-market-b')).toBeVisible();

    await areaSelect.selectOption('Sample Area — North');
    await expect(page.getByTestId('store-card-demo-market-a')).toBeVisible();
    await expect(page.getByTestId('store-card-demo-market-b')).toBeHidden();

    await searchInput.fill('unmatched-query');
    await expect(
      page.getByRole('heading', { name: 'No matching sample stores found' }),
    ).toBeVisible();

    await page.getByRole('button', { name: 'Show all sample stores' }).click();
    await expect(page.getByTestId('store-card-demo-market-a')).toBeVisible();
    await expect(page.getByTestId('store-card-demo-market-b')).toBeVisible();
  });

  test('renders custom 404 page on unknown routes', async ({ page }) => {
    const response = await page.goto('/this-route-does-not-exist/', {
      waitUntil: 'networkidle',
    });
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'We couldn’t find that page.' }),
    ).toBeVisible();
    await page.getByRole('link', { name: 'Back to Home' }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  for (const vp of VIEWPORTS) {
    test(`has no horizontal overflow at ${vp.name} (${vp.width}px)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      for (const route of ALL_ROUTES) {
        await page.goto(route, { waitUntil: 'networkidle' });
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${route} at ${vp.width}px`,
        ).toBeLessThanOrEqual(overflow.innerWidth);
      }
    });
  }
});
