# EVENTRR Portfolio

EVENTRR is an independent design and development studio. This React and Vite portfolio presents its projects, project partners, services, and team.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` for a production build, then `npm run preview` to serve that build locally.

## Update content

- Edit `src/data/projects.js` to add projects and source links. Homepage previews for Elyssia 3.0, Technika 27, and IEEE BITP were captured from local builds. The IVDC 2027 preview was captured from its live conference website.
- Edit `src/components/ProjectPartners.jsx` to update homepage partner cards. Add attributed quotes when project partners provide them.
- Edit `src/data/developers.js` to change team portraits, profiles, and links. The Contact form sends inquiries through FormSubmit to `eventrrs.org@gmail.com`. If delivery fails, a prefilled draft to the same inbox is available.
- Internal navigation stays in the current tab. External website and repository links open in a new tab. The footer lists all three team emails. The accessibility skip link moves focus within the current page. Email and phone links use the visitor’s registered apps.

The charcoal-and-lime theme, responsive layouts, and reduced-motion styles live in `src/index.css`. Scroll reveals are handled by `src/components/AnimatedSection.jsx`.

The homepage includes an Eventrr Ticketing dashboard image and feature summary. The image uses sample data. Hosted registration and WhatsApp ticket delivery are being explored.

Pages load in separate chunks. The shared layout keeps navigation and the footer visible while a page skeleton is on screen. Project and team images reserve their space and show a skeleton until they load. Page entrances, scroll reveals, loading animations, and hover movement respect reduced-motion preferences. A page-level error screen offers a reload action, and unknown routes are marked `noindex` for crawlers.

Vercel configuration adds a content security policy and security response headers.
