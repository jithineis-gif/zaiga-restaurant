# Zaiga Restaurant

A production-ready restaurant website for **Zaiga Restaurant** — a multi-cuisine restaurant serving Indian, Chinese, and Burger dishes.

**Tagline:** Three Cuisines. One Craving.

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** + **Framer Motion** for animations
- **Lucide React** icons
- **React Hook Form** + **Zod** validation
- **Google Fonts:** Playfair Display + DM Sans

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, cuisines, featured dishes, testimonials |
| `/menu` | Full menu with search, filters, spice indicators |
| `/reservations` | Table booking form |
| `/about` | Story, chefs, values, awards |
| `/events` | Upcoming events with RSVP |
| `/gallery` | Masonry grid with lightbox |
| `/contact` | Contact form, hours, map |

## Environment Variables

See `.env.example` for all configurable values.

## Deployment

Deploy to Vercel, Netlify, or any Node.js host:

```bash
npm run build
npm start
```

## Brand Colors

- Deep Saffron: `#E8560A`
- Rich Crimson: `#C0392B`
- Mustard Gold: `#F0A500`
- Dark Charcoal: `#1A1A1A`
- Warm White: `#FAF7F2`
