# Lilly's Boutique

A calm, responsive website for Lilly T Gwanyanya's beauty and self-care services. Built as a static Astro site with strict TypeScript and Tailwind CSS 4 through its Vite plugin.

## What is included

- Home, services, gallery, about, contact, and appointment-request pages.
- Typed service descriptions in `src/data/services.ts`.
- Shared layout, accessible navigation, metadata, canonical URLs, and reusable service cards.
- Netlify Forms-ready appointment form with a form name, hidden `form-name`, honeypot, browser validation, and confirmation page.
- Optional WhatsApp, email, and location details, guarded by explicit environment settings.
- Approved Lilly's Boutique photographs and short work videos in the public media folders.
- Static output suitable for Netlify or another static host.
- Netlify build and publish settings in `netlify.toml`.

## Requirements

- Node.js 22.23.4 or newer.
- npm 9.6.5 or newer.

## Local development

```sh
npm install
npm run dev
```

Astro prints the local address (usually `http://localhost:4321`). Before sharing a deployment, run:

```sh
npm run check
npm run build
npm run preview
```

The generated site is written to `dist/`.

## Contact details and verification

Copy `.env.example` to `.env` for local work, or add the values in your hosting provider's environment settings. `PUBLIC_` variables are included in browser-visible output; **never put secrets, private notes, or credentials in them**.

### WhatsApp

Ask Lilly to confirm the exact number and that she wants it published. Enter the full international number (country code included), for example `+263771234567`, then set:

```dotenv
PUBLIC_WHATSAPP_ENABLED=true
PUBLIC_WHATSAPP_NUMBER=+263771234567
```

The WhatsApp link is omitted unless the flag is exactly `true` and the number passes international-number validation. Keep the flag `false` until Lilly has explicitly verified the number and approved publication. Do not use a sample number in production.

### Email and location

Only publish an email address after Lilly confirms it:

```dotenv
PUBLIC_CONTACT_EMAIL_ENABLED=true
PUBLIC_CONTACT_EMAIL=hello@example.com
```

Email links are omitted unless the flag is exactly `true` and the address is valid. `PUBLIC_LOCATION_LABEL` is optional and appears as public-facing text only. Use a town, neighbourhood, or other approved description; do not publish a private address without permission.

If direct contact details are not configured, the site leaves those links out and directs visitors to the appointment request form.

## Netlify Forms

The form in `src/pages/book.astro` is named `appointment-request`, posts to `/book/thanks/`, and includes Netlify's required hidden `form-name` input and `bot-field` honeypot. Netlify detects the form from the generated HTML at deploy time. After deploying:

1. Confirm form detection is enabled in the Netlify site dashboard.
2. Deploy the site and submit a test request from the public booking page.
3. Confirm the submission appears in Netlify Forms and the thank-you page loads.
4. Configure notification recipients in Netlify, and confirm those recipients with Lilly.
5. If form detection is enabled after the first deploy, trigger a fresh deploy.

The form does not claim an appointment is booked. Lilly should confirm availability directly. If Netlify Forms is not enabled for the deployment, configure a form handler before advertising the form; the static page cannot deliver submissions on its own.

## Content and imagery

- Edit service names and copy in `src/data/services.ts`; this file is typed and shared by the services and booking pages.
- Review the photograph and video crops on each device before publishing; keep descriptive alternative text for meaningful images.
- Update the introductory copy in `src/pages/index.astro` and `src/pages/about.astro` with Lilly's own words when she is ready.
- Set the production canonical origin in `src/config/site.ts` (`site.url`) before launch. The current `.example` host is intentionally non-functional.

## Handover checklist

- [ ] Confirm the boutique name, owner name, service wording, and all public copy with Lilly.
- [ ] Set `site.url` to the final HTTPS domain.
- [ ] Add only approved, optimized photographs and useful alt text.
- [ ] Confirm the international WhatsApp number and publication permission before enabling its flag.
- [ ] Confirm the email address and publication permission before enabling its flag.
- [ ] Add an approved public location description, if desired.
- [ ] Deploy to Netlify and verify form detection, notifications, and a real test submission.
- [ ] Review the site at phone and desktop sizes, keyboard-test navigation and forms, and check contrast.
- [ ] Connect the production domain and verify canonical and social metadata.

## Project structure

```text
src/
  components/   Shared SEO, navigation, footer, and service card
  config/       Site identity and validated public contact settings
  data/         Typed service content
  layouts/      Shared page shell
  pages/        Static pages and booking confirmation
  styles/       Global Tailwind entry and visual system
```
