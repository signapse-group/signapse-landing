import { expect, test } from './fixtures';
test('consent is opt-in, revocable and shared between open landing tabs', async ({
  page,
  context,
}) => {
  const other = await context.newPage();
  await page.goto('/en/privacy-policy');
  await other.goto('/vi/terms-of-service');
  const dialog = page.locator('dialog[open]');
  await page.getByRole('button', { name: 'Customise' }).click();
  await expect(dialog.locator('input:checked')).toHaveCount(1);
  await dialog.locator('[name=preferences]').check();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Customise' })).toBeFocused();
  await page.getByRole('button', { name: 'Customise' }).click();
  await expect(dialog.locator('[name=preferences]')).not.toBeChecked();
  await dialog.locator('[name=analytics]').check();
  await dialog.getByRole('button', { name: 'Save choices' }).click();
  await expect(other.locator('[data-consent]')).toHaveCount(0);
  await other.locator('[data-cookie-settings]').click();
  await expect(other.locator('dialog [name=analytics]')).toBeChecked();
  await other
    .locator('dialog')
    .getByRole('button', { name: 'Từ chối tất cả' })
    .click();
  await page.reload();
  await page.locator('[data-cookie-settings]').click();
  await expect(dialog.locator('input:checked')).toHaveCount(1);
  await other.close();
});
test('blocked storage does not report a successful opt-in', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(document, 'cookie', {
      get() {
        return '';
      },
      set() {
        throw Error('blocked');
      },
    }),
  );
  await page.goto('/en/legal-notice');
  await page.getByRole('button', { name: 'Accept all' }).click();
  await expect(page.locator('[data-consent] [role=alert]')).toBeVisible();
});
