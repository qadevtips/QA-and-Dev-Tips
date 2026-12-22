import { test as base, expect, Page } from '@playwright/test';

type MyFixtures = {
  bannerPage: Page;
};

export const test = base.extend<MyFixtures>({
  bannerPage: async ({ page }, use) => {
    // SETUP: open TodoMVC and inject the green fixture banner
    await page.goto('https://demo.playwright.dev/todomvc');
    await page.evaluate(() => {
      const banner = document.createElement('div');
      banner.id = 'fixture-banner';
      banner.textContent = 'FIXTURE SETUP';
      banner.style.cssText =
        'position:fixed;top:0;left:0;right:0;z-index:9999;background:#16a34a;color:#fff;padding:8px;text-align:center;font-weight:700;';
      document.body.prepend(banner);
    });

    await use(page);

    // CLEANUP: remove the banner (runs even if the test fails)
    await page.evaluate(() => {
      document.getElementById('fixture-banner')?.remove();
    });
  },
});

export { expect };
