export const titles = {
  'terms-of-service': { vi: 'Điều khoản dịch vụ', en: 'Terms of Service' },
  'privacy-policy': { vi: 'Chính sách quyền riêng tư', en: 'Privacy Policy' },
  'cookie-policy': { vi: 'Chính sách cookie', en: 'Cookie Policy' },
  'risk-disclosure': {
    vi: 'Rủi ro tài chính và AI',
    en: 'Risk & AI Disclosure',
  },
  'legal-notice': { vi: 'Thông tin pháp lý', en: 'Legal Notice' },
  'billing-refund-policy': {
    vi: 'Thanh toán và hoàn tiền',
    en: 'Billing & Refund Policy',
  },
} as const;
export type Policy = keyof typeof titles;
export const policies = Object.keys(titles) as Policy[];

export function publishedPolicies(billingEnabled: boolean) {
  return policies.filter(
    (p) => billingEnabled || p !== 'billing-refund-policy',
  );
}

export function policyEdition(policy: Policy, billingEnabled: boolean) {
  if (
    billingEnabled ||
    policy === 'cookie-policy' ||
    policy === 'risk-disclosure'
  )
    return 'v04';
  return 'trial';
}
