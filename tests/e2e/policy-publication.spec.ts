import { expect, test } from './fixtures';
import { policies, titles } from '../../src/i18n/policies';

for (const locale of ['vi', 'en'] as const) {
  test(
    locale +
      ' policies serve only the approved text and remove obsolete version parameters',
    async ({ request }) => {
      for (const policy of policies) {
        const path = '/' + locale + '/' + policy;
        const page = await request.get(path);
        expect(page.status()).toBe(200);
        const html = await page.text();
        expect(html).toContain(titles[policy][locale].replaceAll('&', '&amp;'));
        expect(html).not.toMatch(
          /preview-[12]|Bản xem trước|DEV preview|Simulated dates|2027-04-01|Trên DEV,|On DEV,/i,
        );
        for (const id of ['preview-1', 'preview-2']) {
          const old = await request.get(
            path + '?version=' + id + '&source=email',
            { maxRedirects: 0 },
          );
          expect(old.status()).toBe(302);
          expect(
            new URL(old.headers()['location'], old.url()).pathname +
              new URL(old.headers()['location'], old.url()).search,
          ).toBe(path + '?source=email');
        }
      }
    },
  );
}
