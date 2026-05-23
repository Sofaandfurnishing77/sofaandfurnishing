# Sofa & Furnishing Co. — Business Website

A modern, animated frontend website for **Sofa & Furnishing Co.** — a premium furniture business in Ahmedabad, Gujarat with 30+ years of experience.

## Features

- **Pages:** Home, About, Products & Services, Contact Us
- **8 Service Categories** with 6–9 photo galleries each (lightbox viewer)
- **Furniture-themed design** — warm wood tones, gold accents, elegant typography
- **Animations** — Framer Motion scroll reveals, hover effects, hero animations
- **Business details** — Address, phone, email contact info integrated throughout
- **Responsive** — Mobile-friendly navigation and layouts

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/              # Pages (Home, About, Products, Contact)
├── components/       # UI, layout, home, products, gallery
├── data/             # Services data with images
└── lib/              # Business constants
```

## Customization

- **Business info:** Edit `src/lib/constants.ts`
- **Product photos:** Place images in `src/assets/<category>/` as `1.png` … `5.png` (see `src/assets/README.md`)
- **Image alt text:** Edit `src/data/service-images.ts`
- **Colors:** Edit `tailwind.config.ts`

## Product images

All gallery photos are imported from `src/assets/`. Each service category has its own folder with 5 images. Replace the placeholder files with your real photos using the same filenames.
