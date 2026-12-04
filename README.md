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

Note: the live Firebase site was deployed from a newer build than this
repo's main branch as of December 2026, so it also has Roadmap and
Certifications pages that are not in this repo yet. Do not redeploy from
this repo until those pages have been reconciled with the live site.
