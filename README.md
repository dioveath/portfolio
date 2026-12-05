# Saroj Rai's Portfolio Website

<p align="center">
  <img alt="Saroj Rai portfolio hideout" src="hide_out.png" width="70%" />
</p>

## Technologies

- Next.js
- React
- Chakra UI
- Framer Motion
- React Three Fiber / Three.js

## Requirements

- Node.js 20.19 or newer
- pnpm 11.22.0

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Newsletter

The homepage signup posts straight to a [Kit](https://kit.com) form; there is no backend or API key.

1. In Kit, create an inline form (Grow → Landing Pages & Forms) and copy the number from its URL.
2. Set it as `KIT_FORM_ID` in `config/newsletter.ts`. The form's text lives in the same file.

While `KIT_FORM_ID` is empty, the form is hidden in production builds and shown disabled in development. Double opt-in and confirmation emails are configured in Kit.

## Quality checks

```bash
pnpm check
```
