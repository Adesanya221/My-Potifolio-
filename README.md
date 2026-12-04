# Oluwafisayomi Adesanya — Portfolio

Personal portfolio website for Adesanya Oluwafisayomi Ignatius, a full-stack
developer based in Lagos, Nigeria.

Live site: https://my-potifolio-95cf0.web.app

## What it shows

- About, skills, projects, experience and contact
- Live clock and USD to NGN exchange rate
- Contact form (messages are saved to Firebase Firestore)

## Tech

React, TypeScript, Vite, Tailwind CSS, shadcn/ui, Firebase (Hosting,
Firestore, Analytics). Animations use GSAP + @gsap/react with ScrollTrigger
and Lenis smooth scrolling (same setup as the Shake Autos car site);
the exchange rate is fetched with TanStack React Query, cached for 1 hour.
There is no splash screen — the site loads straight into the content.

The contact form saves a copy to Firestore and opens the visitor's email
app with a message pre-addressed to adesanyafisayo112@gmail.com, so
enquiries reach the inbox instead of sitting in a database.

## Projects featured

- Naija Torch — Nigerian digital news platform I built and run
- Shake Autos — car marketplace for verified cars in Nigeria
- Maize Leaf Disease Detection — AI model that detects maize leaf diseases
- Ignis Tech — virtual tech training platform I founded
- CITIZEN APP, Crypto Dashboard, Ogun Weather App, Snake Game

## Contact

- Email: adesanyafisayo112@gmail.com
- Phone / WhatsApp: +234 813 878 4682
- GitHub: https://github.com/Adesanya221
- LinkedIn: https://www.linkedin.com/in/oluwafisayomi-adesanya-09452922b

## Run it locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
firebase deploy --only hosting
```

The repo now also has the Roadmap (`/roadmap`) and Certifications
(`/certifications`) pages, rebuilt from the live site's own data so the
repo matches what visitors already see live. The Certifications cards
are text-only on purpose — the live site's certificate images are all
broken, so no images are used here. The live site's Resume dropdown
link to `/assets/resume/resume.pdf.pdf` was deliberately not recreated:
that file does not exist; the CV download on this site uses
`/assets/profile/CV.pdf`.
