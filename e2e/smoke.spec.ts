import { expect, test as base, type Page } from '@playwright/test';
import { navLinks, routes, site } from '../src/data/site';

/** Fails any test whose page logs a console error or has a request fail. */
const test = base.extend<{ problems: string[] }>({
  problems: [
    async ({ page }, use) => {
      const problems: string[] = [];

      page.on('console', (message) => {
        if (message.type() === 'error') problems.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => problems.push(`error: ${error.message}`));
      page.on('requestfailed', (request) => {
        problems.push(`failed: ${request.url()} ${request.failure()?.errorText}`);
      });
      page.on('response', (response) => {
        if (response.status() >= 400) {
          problems.push(`status ${response.status()}: ${response.url()}`);
        }
      });

      await use(problems);
      expect(problems).toEqual([]);
    },
    { auto: true },
  ],
});

/** The section's top has reached the header, or the page cannot scroll further. */
async function expectScrolledTo(page: Page, id: string) {
  await expect(page).toHaveURL(new RegExp(`/#${id}$`));
  await expect(page.locator(`#${id}`)).toBeInViewport();
  await expect
    .poll(() =>
      page.evaluate((sectionId) => {
        const top = document.getElementById(sectionId)!.getBoundingClientRect().top;
        const header = document.querySelector('header')!.getBoundingClientRect().bottom;
        const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;

        return Math.abs(top - header) <= 8 || (atEnd && top > header);
      }, id),
    )
    .toBe(true);
}

for (const path of [routes.home, routes.scrollStudio]) {
  test.describe(path, () => {
    test.beforeEach(async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await page.waitForLoadState('networkidle');
    });

    test('loads with exactly one h1', async ({ page }) => {
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
    });

    test('the main nav lists the sections in page order', async ({ page }) => {
      await expect(
        page.getByRole('navigation', { name: 'Main' }).getByRole('link'),
      ).toHaveText(['Work', 'Experiments', 'About', 'Services', 'Contact']);
    });

    for (const { id, label } of navLinks) {
      test(`the ${label} link scrolls to its section`, async ({ page }) => {
        const nav = page.getByRole('navigation', { name: 'Main' });
        await nav.getByRole('link', { name: label }).click();
        await expectScrolledTo(page, id);
        // The heading is clear of the sticky header.
        await expect
          .poll(() =>
            page.evaluate((sectionId) => {
              const heading = document.getElementById(`${sectionId}-title`)!;
              const header = document.querySelector('header')!;

              return (
                heading.getBoundingClientRect().top -
                header.getBoundingClientRect().bottom
              );
            }, id),
          )
          .toBeGreaterThan(0);
      });
    }

    test('Download CV points to the PDF', async ({ page, request }) => {
      const link = page.getByRole('link', { name: 'Download CV' });
      await expect(link).toHaveAttribute('href', site.cvPath);
      await expect(link).toHaveAttribute('download', '');

      const file = await request.get(site.cvPath);
      expect(file.status()).toBe(200);
      expect(file.headers()['content-type']).toBe('application/pdf');
    });
  });
}

test('the ScrollStudio card opens the case study', async ({ page }) => {
  await page.goto(routes.home);
  await page.waitForLoadState('networkidle');
  await page
    .getByRole('article', { name: 'ScrollStudio' })
    .getByRole('link', { name: 'Case study' })
    .click();

  await expect(page).toHaveURL(routes.scrollStudio);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('ScrollStudio');
  await page.waitForLoadState('networkidle');
});

test.describe('package prices', () => {
  test.use({ timezoneId: 'Europe/London' });

  test('the currency toggle switches the prices and remembers it', async ({ page }) => {
    const card = page.locator('#work-with-me').getByRole('article').first();

    await page.goto(routes.home);
    await page.waitForLoadState('networkidle');
    await expect(card).toContainText('Starting from USD 150');

    await page.getByRole('radio', { name: 'PKR' }).check();
    await expect(card).toContainText('Starting from PKR 42,000');

    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('radio', { name: 'PKR' })).toBeChecked();
    await expect(card).toContainText('Starting from PKR 42,000');

    await page.getByRole('radio', { name: 'USD' }).check();
    await expect(card).toContainText('Starting from USD 150');
  });
});
