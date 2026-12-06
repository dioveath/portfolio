export const KIT_FORM_ID = '';

export const KIT_FORM_ACTION = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;

export const isNewsletterConfigured = KIT_FORM_ID !== '';

export const NEWSLETTER_COPY = {
  intro: '[Newsletter one-liner]',
  emailPlaceholder: 'you@email.com',
  submitLabel: '[Subscribe]',
  successMessage: '[Success message]',
  errorMessage: '[Error message]',
  emailLabel: 'Email address',
  verifyTitle: 'Confirm your subscription',
} as const;
