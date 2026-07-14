# Academy School Platform

Modern, high-performance, and SEO-ready school promotional and management website built with Next.js, Supabase, Tailwind CSS, Shadcn/ui-style components, and English demo content.

This project is designed as a production-ready demo for a private, charter, or independent school. It includes a polished public website, protected admin dashboard, Supabase-ready data layer, and local fallback mock data so the app looks complete even before a live database is connected.

## Live Demo

Demo: https://academy-school-platform.netlify.app/

Repository: https://github.com/adilahmetsargin/academy-school-platform

## Features

- Modern school homepage with hero, mission, vision, statistics, quick links, and announcements
- Fully English public website content and realistic demo data
- About page with school history timeline and staff directory
- Dynamic announcements list and ISR-powered announcement detail pages
- Admissions page with application and visit workflow
- School calendar page with upcoming events
- Family resources hub for handbooks, reports, board documents, legal notices, forms, transportation, food service, and wellness support
- Responsive gallery with image lightbox
- Contact page with validated form submission
- Protected admin dashboard
- Admin metrics overview and unread message center
- Announcement CRUD management
- Staff CRUD management
- Gallery CRUD management
- Message inbox with mark-as-read support
- Supabase Auth-ready login flow
- Supabase PostgreSQL schema included
- Demo-mode fallback store when Supabase credentials are not configured
- Optimized images via `next/image`
- App Router architecture with Server Actions

## Tech Stack

- **Framework:** Next.js 15, App Router
- **Language:** TypeScript
- **UI:** Tailwind CSS, Shadcn/ui-style primitives, Lucide React
- **Forms:** React Hook Form, Zod
- **Database:** Supabase PostgreSQL
- **Auth:** Supabase Auth
- **Data Mutations:** Next.js Server Actions
- **Deployment Target:** Netlify, Vercel, or any Next.js-compatible host

## Project Structure

```txt
app/
  (public)/
    page.tsx
    about/
    admissions/
    announcements/
    calendar/
    contact/
    gallery/
    resources/
  (auth)/
    login/
  admin/
    announcements/
    gallery/
    messages/
    staff/
components/
  admin/
  ui/
lib/
  actions/
  supabase/
  data.ts
  demo-store.ts
  mock-data.ts
supabase/
  schema.sql
middleware.ts
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

Build for production:

```bash
npm run build
```

## Demo Admin Login

When Supabase is not configured, the app runs in local demo mode.

```txt
Email: demo@evergreen.edu
Password: password123
```

Demo-mode admin changes are stored in memory for the current server session. Connect Supabase for persistent production data.

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are missing, the app automatically falls back to mock data.

## Supabase Setup

Run the SQL schema in:

```txt
supabase/schema.sql
```

Included tables:

- `announcements`
- `staff`
- `gallery`
- `contact_messages`

The schema also enables Row Level Security and includes public read policies for public content, public insert for contact messages, and authenticated management policies for admin users.

## Public Pages

- `/` - Home
- `/about` - About & Staff
- `/admissions` - Admissions
- `/announcements` - Announcements
- `/announcements/[id]` - Announcement detail
- `/calendar` - School Calendar
- `/gallery` - Gallery
- `/resources` - Family Resources & Documents
- `/contact` - Contact
- `/login` - Admin login

## Admin Pages

- `/admin` - Dashboard overview
- `/admin/announcements` - Announcement management
- `/admin/staff` - Staff management
- `/admin/gallery` - Gallery management
- `/admin/messages` - Contact message inbox

Admin routes are protected by `middleware.ts`. Unauthenticated users are redirected to `/login`.

## Design Direction

The interface uses a professional educational theme with:

- Deep navy foundation
- Crisp white content surfaces
- Gold accent color
- Clean cards and compact admin tables
- Responsive layouts for mobile and desktop
- Education-focused Unsplash imagery

## Deployment Notes

For Netlify:

1. Connect the GitHub repository.
2. Set the build command:

```bash
npm run build
```

3. Set environment variables in Netlify project settings.
4. Deploy.

After deployment, update the `Live Demo` section in this README with the Netlify URL.

## License

This project is provided as a portfolio/demo school platform. Customize branding, content, policies, and legal documents before using it for a real institution.
