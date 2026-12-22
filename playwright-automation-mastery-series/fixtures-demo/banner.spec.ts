import { test, expect } from './fixtures';

test('adds a todo item with isolated fixture banner', async ({ bannerPage }) => {
  const banner = bannerPage.locator('#fixture-banner');
  await expect(banner).toBeVisible();
  await expect(banner).toHaveText('FIXTURE SETUP');

  const input = bannerPage.getByPlaceholder('What needs to be done?');
  await input.fill('Verify fixture cleanup');
  await input.press('Enter');

  await expect(bannerPage.getByText('Verify fixture cleanup')).toBeVisible();
});
