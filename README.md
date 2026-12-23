# Forge Fitness — Gym Website

A marketing website for **Forge Fitness**, designed to turn visitors into members: bold visuals, animated sections and clear calls to action.

## Features

- **Animated experience** — GSAP-powered scroll and entrance animations
- **Modern UI** — Lucide icons, utility-first styling with Tailwind CSS 4
- **Responsive** — mobile-first layout across all sections

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animation:** GSAP
- **Icons:** Lucide React

## Getting Started

```bash
git clone https://github.com/sourabh2421/Forge-fitness.git
cd Forge-fitness
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment & Leads

Copy `.env.example` to `.env.local`. `API_NINJAS_KEY` is optional — without
it the plan-builder falls back to its built-in exercise/food catalog.

The free-trial and contact forms have no backend: they open a pre-filled
WhatsApp chat to the gym's published number (single source of truth in
`src/lib/site-config.ts`, overridable via `NEXT_PUBLIC_GYM_WHATSAPP_NUMBER`),
and the visitor presses Send to deliver the lead.

## Author

Built by [Sourabh Singh](https://github.com/sourabh2421) — Full Stack Developer helping local businesses get found on Google.
