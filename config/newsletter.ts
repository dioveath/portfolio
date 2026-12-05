// Kit form ID: the number in your inline form's URL or embed code (Kit → Grow → Landing Pages & Forms).
// It is public, so it is safe to commit. While it is empty, the signup form is hidden in production builds
// and shown disabled in development.
export const KIT_FORM_ID = '';

export const KIT_FORM_ACTION = `https://app.kit.com/forms/${KIT_FORM_ID}/subscriptions`;

export const isNewsletterConfigured = KIT_FORM_ID !== '';

export const NEWSLETTER_COPY = {
  intro: '[Newsletter one-liner]',
  emailPlaceholder: 'you@email.com',
  submitLabel: '[Subscribe]',
  successMessage: '[Success message]',
  errorMessage: '[Error message]',
  // Read by screen readers only.
  emailLabel: 'Email address',
  verifyTitle: 'Confirm your subscription',
} as const;
