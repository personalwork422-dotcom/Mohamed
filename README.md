# Teacher Proposal Website

A reusable, mobile-first proposal site built with Next.js, React, TypeScript, and Tailwind CSS. The presentation is intentionally unbranded.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root route redirects to `/p/mohamed-ezzat`.

## Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel

Import this repository into Vercel and deploy with the default Next.js settings.

## Add another teacher

1. Add a new entry to `data/proposals.ts` using a URL-safe `slug`.
2. Include only verified observations and agreed proposed features.
3. Add real demonstration assets only when supplied; never label illustrative UI as a real client project.
4. The route is generated automatically by `generateStaticParams()`.

## Privacy

All proposal pages send `noindex, nofollow` metadata. There is no public teacher directory or sitemap.

## Current proposal data

The Mohamed Ezzat profile is based on the Instagram screenshot supplied. Observations are limited to that post. The demonstration area is explicitly labelled as illustrative until real project captures are provided.
