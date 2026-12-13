# Laoag & Paoay Heritage Guide

A static Astro guide to the heritage sites, festivals, and visitor planning basics of Laoag and Paoay, Ilocos Norte.

## Requirements

- Node.js `>=22.23.4`
- npm

The project has been verified with Node.js 26.4.0.

## Run locally

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:4321`.

```sh
npm run build
```

The production build is written to `dist/`.
Use `npm run dev` for local testing; the Vercel adapter does not use Astro's standard preview server.

## Routes

- `/` - Home, destination overview, and three featured highlights.
- `/landmarks/` - Six heritage, landmark, and natural attraction cards.
- `/festivals/` - Four festival cards, visitor etiquette, and schedule caveats.
- `/visit/` - Travel planning information, tourism desk status, and the contact form.
- `/thanks/` and `/error/` - Contact form confirmation pages.

## Project structure

- `src/layouts/BaseLayout.astro` - Document shell, persistent theme, animations, and shared chrome.
- `src/components/Header.astro` and `Footer.astro` - Shared navigation and footer.
- `src/components/` - Page banner, section, landmark, festival, and contact form components.
- `src/data/` - Structured landmark, festival, and visitor information.
- `src/scripts/animations.js` - GSAP and ScrollTrigger lifecycle.
- `src/styles/global.css` - Tailwind CSS v4 import, theme tokens, and `.dark` variant.
- `public/images/` - Local photos; source and license links are shown with their images.

## Content and contact status

- The visitor page does not invent local tourism office hours or phone numbers. Confirm current details with the official provincial or city government before visiting.
- Seasonal and transport details are planning guidance, not live schedules or forecasts. Reconfirm with the carrier, local operator, and weather advisories.
- The contact form posts to `/api/contact`, which validates inputs and sends plain-text email through Resend. It includes a hidden honeypot and redirects to confirmation or error pages.
- Copy `.env.example` to `.env` for local testing and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL`. Never commit `.env` or share the API key.
- The form uses Resend's `onboarding@resend.dev` test sender, which can deliver only to the email address registered with your Resend account.
- Set the same two variables in the Vercel project's Environment Variables for Preview and Production deployments. Redeploy after changing them.
- The `/api/contact` route runs on Vercel through the adapter. Test locally with `npm run dev` and verify production delivery on the deployed site.

## Deployment

The site remains statically generated apart from the on-demand `/api/contact` endpoint. Import the repository into Vercel and use `npm run build`; the Vercel adapter configures the output automatically.
