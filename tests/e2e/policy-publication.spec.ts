import { expect, test } from './fixtures';
import { policies, titles } from '../../src/i18n/policies';

const billing = process.env.BILLING_ENABLED === 'true';
for (const locale of ['vi', 'en'] as const) {
  test(
    locale +
      ' policies serve only the approved text and remove obsolete version parameters',
    async ({ request }) => {
      for (const policy of policies) {
        const path = '/' + locale + '/' + policy;
        const page = await request.get(path);
        if (policy === 'billing-refund-policy' && !billing) {
          expect(page.status()).toBe(404);
          expect(
            (await request.get(path + '?version=preview-2')).status(),
          ).toBe(404);
          continue;
        }
        expect(page.status()).toBe(200);
        const html = await page.text();
        expect(html.includes('/' + locale + '/billing-refund-policy')).toBe(
          billing,
        );
        if (!billing)
          expect(html).not.toMatch(
            /thanh toán|hoàn tiền|trả phí|hóa đơn|tự động gia hạn|billing|payments?|refunds?|renewal|invoice|paid plan|subscription/i,
          );
        if (policy === 'terms-of-service')
          expect(
            html.includes(
              locale === 'vi'
                ? 'miễn phí trong giai đoạn thử nghiệm'
                : 'free to use during the trial period',
            ),
          ).toBe(!billing);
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
