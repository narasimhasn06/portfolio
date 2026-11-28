# Portfolio: Narasimha Murthy SN

**Live:** https://narasimha-automation.vercel.app

One page that shows my four freelance services (workflow automation, .NET development,
database & API work, AI integration), each backed by a case study from
[ServiceDesk](https://github.com/narasimhasn06/servicedesk), a working demo for a fictional coaching business.

Lighthouse (mobile): Performance 99 · Accessibility 100 · Best Practices 100 · SEO 100

## Stack

Next.js 16 (App Router, static) · TypeScript · Tailwind CSS · Vercel

## Edit the content

All the wording, links and case-study numbers live in [`src/data/site.ts`](src/data/site.ts).
The layout is in [`src/app/page.tsx`](src/app/page.tsx), and the architecture diagram is [`public/architecture.svg`](public/architecture.svg).

## Run locally

```
npm install
npm run dev      # http://localhost:3000
npm run build    # the same check Vercel runs before each deploy
```

Every push to `main` deploys automatically on Vercel.
