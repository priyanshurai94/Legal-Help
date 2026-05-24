# Legal Help — District Legal Assistance Platform

A modern, responsive multi-page legal services website for district-level legal help and case coordination.

## Tech Stack

- React 19 + TypeScript
- React Router
- Vite
- Tailwind CSS v4
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, services preview, process, testimonials |
| `/about` | About — Mission, vision, why choose us, process |
| `/services` | All 6 legal services with cards |
| `/faq` | FAQ accordion |
| `/contact` | WhatsApp contact form |

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── pages/           # Route pages
├── layouts/         # MainLayout (navbar, footer, outlet)
├── components/      # UI, sections, layout
├── data/            # Services & FAQ content
├── constants/       # Contact details
└── utils/           # WhatsApp & phone validation
```
