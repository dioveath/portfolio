export const KIT_FORM_ID = '10291849';

export const KIT_FORM_ACTION = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;

export const isNewsletterConfigured = KIT_FORM_ID.length > 0;

export const NEWSLETTER_COPY = {
  intro: 'Get updates on what I’m building.',
  emailPlaceholder: 'you@email.com',
  submitLabel: 'Subscribe',
  successMessage: 'Check your inbox to confirm your subscription.',
  errorMessage: 'Something went wrong. Please try again.',
  emailLabel: 'Email address',
  verifyTitle: 'Confirm your subscription',
} as const;
