# SBFOI LLC Corporate Website

Next.js 14 (App Router) + React + Tailwind CSS. No other runtime dependencies.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy (GitHub → Vercel)

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repo. Framework is auto-detected as Next.js. Click **Deploy**.
3. After you connect your domain, update `url` in `lib/site.js` (used for SEO, sitemap and robots).

## Things to review before going live

- `lib/site.js`: confirm company details and set the real domain in `url`.
- Privacy Policy and Terms are general templates. Have them reviewed by a qualified attorney.
- Add a business mailing address / phone only if you have real ones. None are invented here.
- Imagery uses original SVG illustrations. Replace with licensed photos in `/public` if you wish.

## Contact form backend

The form on `/contact` has **no backend**: it opens the visitor's email app with a pre-filled message to `sbfoiweb@gmail.com`. To receive submissions directly on the site, you need one of:

- A form service (Formspree, Web3Forms, Basin): create a free form, then `POST` to its endpoint from `components/ContactForm.js`.
- Or a Next.js route handler (`app/api/contact/route.js`) that sends mail through a provider such as Resend, using an API key stored in Vercel environment variables.

## Structure

```
app/            pages (/, /about, /our-business, /wholesale-ecommerce,
                /business-consulting, /contact, /privacy-policy, /terms)
components/     Header, Footer, CTA, cards, ContactForm, Logo, icons
lib/site.js     company data and navigation
public/logo.png your logo (cropped, transparent background)
```
