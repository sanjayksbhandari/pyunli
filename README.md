# Pyunli NGO Website

A clean, emotional, modern, and sober NGO website for **Pyunli** (Uttarakhand, India), built with:

- Next.js (App Router)
- React
- Tailwind CSS
- TypeScript

The site is designed for fast loading, SEO readiness, mobile responsiveness, and simple deployment.

## Pages

- Home
- About Us
- Our Work
- Donate
- Events & Gallery
- Contact

Also includes:

- Reusable header/footer/components
- Floating lightweight Pyunli-only chatbot
- Gallery modal with swipe support
- SEO metadata, robots, and sitemap routes

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build and Production Run

```bash
npm run build
npm run start
```

## Deployment

### Vercel (recommended)

1. Push this project to GitHub.
2. Import repository in Vercel.
3. Framework preset: Next.js (auto-detected).
4. Deploy.

### GoDaddy / static-friendly hosting

For static export style hosting, first configure `next.config.ts` for static export if needed in your target setup, then run:

```bash
npm run build
```

Upload generated output based on your host strategy (or deploy through Vercel and connect your GoDaddy domain).

## Project Structure

- `src/app` - routes and page-level metadata
- `src/components` - reusable UI blocks and chatbot/gallery components
- `src/lib/site-data.ts` - central content and mock data
- `public/images` - local optimized SVG visuals

## Notes

- Razorpay and UPI sections are provided as placeholders for safe integration.
- Contact form is static UI and can be connected to an API/email service later.
