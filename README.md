# Educatin — Premium Coaching Institute Landing Page

A production-ready, conversion-focused landing page for a modern coaching institute.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** with custom design tokens
- **Framer Motion** for micro-interactions
- **React Hook Form** + **Zod** validation
- **next-themes** (dark mode)
- **Lucide React** icons

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL` — public URL for SEO / canonical
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number (digits, no `+`)
- `NEXT_PUBLIC_CONTACT_PHONE` — display phone
- `NEXT_PUBLIC_CONTACT_EMAIL` — contact email

## Structure

```
src/
  app/                 App router (layout, page, globals, metadata)
  components/          Reusable UI primitives + global widgets
  sections/            Page sections (Hero, Courses, Faculty, ...)
  lib/                 Utilities, data, types, schemas, contexts
```

## Highlights

- Premium glassmorphism, gradient mesh, soft shadows
- Sticky transparent navbar that hardens on scroll
- Inquiry modal with form validation + success state
- Floating WhatsApp pulse + mobile sticky CTA bar
- Recent admissions toast for social proof
- Animated counters, scroll reveals, FAQ search
- Full SEO: OpenGraph, Twitter cards, JSON-LD `EducationalOrganization`
- Dark mode + reduced-motion friendly
