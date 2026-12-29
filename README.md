# Morventic Remarketing | Design 07 (Gowez-inspired)

This is a **new, separate** React/Vite design candidate based on the layout language of the user-supplied Gowez WordPress/Elementor archive. It is not a WordPress installation. No competing company's branding or bicycles are shipped. The page structure has been translated into Morventic's B2B buying/wholesale business.

## Pages and URLs

Each page is available in German (`/de`), English (`/en`), and Traditional Chinese (`/zh`). Routes: home, about, products, wholesale, sell, contact, impressum and privacy.

## Features

- User-supplied MR Modern Tech logo (black M / dark green R), inverse footer version and favicon.
- Morventic category imagery for all nine hardware categories.
- Gowez-inspired large-format visual hero, promotional tile grid, marquee, featured products/category cards, company story, services, trading steps, FAQ, and footer CTA.
- Fully responsive navigation and product mega-menu, DE/EN/Traditional Chinese language selector, touch-friendly navigation, category filtering, scroll reveals and reduced-motion support.
- B2B contact, wholesale and sell-to-us forms with required fields, file upload UI, consent, validation and backend integration point.
- Optional serverless inquiry endpoint using verified Resend sender configuration.

## Quick start

```powershell
cd D:\Morventic7
npm install
npm run dev
# http://localhost:5173/de
npm run build
```

## Backend email configuration

The `/api/inquiry` endpoint works on Vercel after creating an email sending identity and setting three variables in Vercel project settings:
- `RESEND_API_KEY` (secret)
- `FROM_EMAIL` (a verified sender address/domain)
- `INQUIRY_TO_EMAIL=info@morventic.de`

The form **does not pretend to send** if email is unconfigured: it shows a fallback to open a mail draft. Selected attachments are *not* automatically attached to that fallback draft. The serverless API supports up to 4 files, 3 MB combined, when email is configured.

The source includes no payment gateway or shopping cart. The admin CMS and persistent database have not been provisioned in this design candidate.

## Legal release gate

`/impressum` and `/privacy` are drafts. The owner must supply a verified full legal name/address and data processing details, and have the texts checked before commercial launch.

## Security

Do not commit production secrets or paste credentials into the chat. Configure them only in the Vercel environment. These endpoints require a provider and may need CAPTCHA/rate-limiting before public rollout. No certification, repair/refurbishment or stock/price guarantees are claimed.

## Deploy

The intended production repository is `Mahimedia456/morventic7` and linked Vercel project is `morventic7`.

```powershell
.\PUSH-MORVENTIC7.ps1
```

The script stages and pushes source using your local authenticated Git, without force-pushing. A successful push will trigger the linked Vercel project's Git integration. See status in delivery notes for permission constraints.
