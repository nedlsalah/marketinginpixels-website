# Marketing in Pixels website

Rebuild of marketinginpixels.com using the same technology and quality system as the NEDLSALAH website.

## Stack

- React 19.3.1 + TypeScript ~7.0.2 + Vite 8.3.6
- Tailwind CSS 4.3.5 through @tailwindcss/vite (CSS-first, @theme inline tokens)
- lucide-react icons only
- clsx + tailwind-merge, cn() helper in src/lib
- oxlint
- No heavy animation libraries. Motion is CSS + IntersectionObserver + requestAnimationFrame.
- Self-hosted fonts: Bricolage Grotesque (display), Geist (body), IBM Plex Sans Arabic
- English + Arabic with full RTL, dark + light theme

## Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy

GitHub Pages from `main` with GitHub Actions (`.github/workflows/deploy.yml`).
Repo settings, Pages, Source must be **GitHub Actions**.
`vite.config.ts` base is `/marketinginpixels-website/` for the Pages project URL.
Change base to `/` when deploying to the custom domain marketinginpixels.com.

## Before going live on the real domain

1. Create a Web3Forms access key for the company inbox at web3forms.com and
   replace `WEB3FORMS_ACCESS_KEY` in `src/data/content.ts`. Until then the
   contact form sends the enquiry through WhatsApp instead, so no lead is lost.
2. Confirm the contact email shown on the site.
3. Point the domain DNS at the host and set base to `/`.
