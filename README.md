# Lilly's Boutique

A calm, responsive website for Lilly T Gwanyanya's beauty and self-care services. Built as a static Astro site with strict TypeScript and Tailwind CSS 4 through its Vite plugin.

## What is included

- Home, services, gallery, about, contact, booking, thank-you, and not-found pages.
- Typed site, contact, and service information in `src/config/site.ts`.
- Shared layout, accessible navigation, metadata, canonical URLs, and reusable service cards.
- Netlify Forms-ready booking and contact forms with hidden form names, honeypots, browser validation, and a shared confirmation page.
- Optional WhatsApp, email, phone, and location details, guarded by explicit environment settings.
- Canonical and Open Graph URLs, BeautySalon structured data, robots.txt, and an XML sitemap.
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

`PUBLIC_SITE_URL` sets the canonical, Open Graph, robots, and sitemap origin. It defaults to `https://lillys-boutique.netlify.app`. Set the final custom domain here only after it has been configured.

### WhatsApp booking handoff

The private WhatsApp destination is stored in `src/config/site.ts` under `privateBooking`.
It is used only by the `/book/` form and must never be rendered in public UI or metadata.
Static Astro output keeps client-side configuration technically visible in the JavaScript bundle;
server-side concealment would require a Netlify Function.

### Email, location, hours, and social profiles

Only publish contact details after Lilly confirms them:

```dotenv
PUBLIC_CONTACT_EMAIL_ENABLED=false
PUBLIC_CONTACT_EMAIL=
PUBLIC_LOCATION_LABEL=
```

Email links are omitted unless the flag is exactly `true` and the value passes validation. `PUBLIC_LOCATION_LABEL` is optional and appears as public-facing text only. Use an approved town or neighbourhood, not a private address. Opening hours currently ask visitors to enquire; update them in `src/config/site.ts` when confirmed. Add social profile URLs there only after they have been verified.

If direct contact details are not configured, the site leaves those links out and visitors can use either Netlify form.

## Netlify Forms

The booking form in `src/pages/book.astro` and contact form in `src/pages/contact.astro` are included in the static HTML with Netlify's required hidden `form-name` inputs and `bot-field` honeypots. The contact form submits normally to `/thank-you/`; the booking form uses a JavaScript-enhanced Netlify submission in parallel with the WhatsApp handoff. Netlify detects forms from the generated HTML at deploy time. After deploying:

1. Confirm form detection is enabled in the Netlify site dashboard.
2. Deploy the site and submit a test request from the public booking page.
3. Confirm the submission appears in Netlify Forms and the thank-you page loads.
4. Configure notification recipients in Netlify, and confirm those recipients with Lilly.
5. If form detection is enabled after the first deploy, trigger a fresh deploy.

The form does not claim an appointment is booked. Lilly should confirm availability directly. If Netlify Forms is not enabled for the deployment, configure a form handler before advertising the form; the static page cannot deliver submissions on its own.

## Content and imagery

- Edit confirmed site, contact, and service information in `src/config/site.ts`; the typed service data is shared by the services and booking pages.
- Review the photograph and video crops on each device before publishing; keep descriptive alternative text for meaningful images.
- Update the introductory copy in `src/pages/index.astro` and `src/pages/about.astro` with Lilly's own words when she is ready.
- Set `PUBLIC_SITE_URL` to the final HTTPS domain in the Netlify environment before launch.

## Handover checklist

- [ ] Confirm the boutique name, owner name, service wording, and all public copy with Lilly.
- [ ] Set `PUBLIC_SITE_URL` to the final HTTPS domain.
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
  config/       Site identity, services, and validated public contact settings
  data/         Typed service-data exports
  layouts/      Shared page shell
  pages/        Static pages and booking confirmation
  styles/       Global Tailwind entry and visual system
```
