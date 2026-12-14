# Projekts. — Website Showcase & Community Voting Platform

A curated website discovery directory and Reddit/Product Hunt-style community voting arena built with Next.js 16, React 19, Neon PostgreSQL, Drizzle ORM, and Clerk authentication.

🔗 **Live Demo**: [projekts-web.vercel.app](https://projekts-web.vercel.app/)

## Features

- **Curated Website Showcase Cards** — Mini browser-chrome preview frames with live domain favicons (and deterministic monogram fallbacks), color-coded preview themes, and top-3 leaderboard rank badges (`#01`, `#02`, `#03`)
- **Inline Optimistic Upvote & Downvote** — Vote directly on showcase cards, ranked feed rows, and detail pages with instant optimistic UI updates, rollback on failure, and atomic SQL score updates in PostgreSQL
- **Explore Directory & Ranked Feed** — Instant keyword search, URL-synced filters (`?q=`, `?tag=`, `?sort=`, `?view=`), dynamic category tag pills with counts, multiple sort modes (`votes`, `newest`, `oldest`, `name`), and a **Gallery Grid ↔ Ranked Feed** toggle
- **Live Homepage Metrics** — Real-time website count, cumulative community votes, active category count, and trending tags queried directly from Neon PostgreSQL
- **Website Submission Studio (`/share`)** — Auto-generated URL slugs, automatic `https://` URL normalization, interactive tag chip builder with quick-add suggestions, and a sticky **Live Card Preview**
- **Website Detail Pages (`/products/[slug]`)** — Browser showcase header, sticky voting & metadata sidebar, one-click clipboard link sharing, clickable category tags, and tag-matched related website recommendations
- **Admin Moderation Dashboard (`/admin`)** — Protected admin view with KPI summary cards, status tabs (`All`, `Pending`, `Approved`, `Rejected`), live search filtering, and approve/reject/delete controls
- **Multi-Organization Support (`/organization/[id]`)** — Create or switch Clerk organizations, submit websites under an org, and browse organization showcase pages
- **Light & Dark Editorial Themes** — Warm alabaster light mode and deep obsidian dark mode powered by CSS design tokens, `Plus Jakarta Sans`, `Inter`, and `Geist Mono`

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript & React 19
- **Database**: Neon Serverless PostgreSQL + Drizzle ORM
- **Authentication & Orgs**: Clerk (`@clerk/nextjs`)
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Lucide Icons, Sonner toasts
- **Validation**: Zod + React Hook Form

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database
- A [Clerk](https://clerk.com) application

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Sagun4/projet.git
   cd projet
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and fill in your credentials:
   - `DATABASE_URL` — Neon PostgreSQL connection string
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — From Clerk dashboard
   - `CLERK_SECRET_KEY` — From Clerk dashboard
   - `NEXT_PUBLIC_APP_URL` — Application base URL (e.g. `http://localhost:3000` locally or your production domain)

4. Push the database schema (and optionally seed sample websites):
   ```bash
   npm run db:push
   npm run db:seed
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

See [`.env.example`](.env.example) for the full template:

- `DATABASE_URL` — Neon PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk publishable key
- `CLERK_SECRET_KEY` — Clerk secret key
- `NEXT_PUBLIC_APP_URL` — Base URL used for Open Graph / metadata links
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL` / `NEXT_PUBLIC_CLERK_SIGN_UP_URL` — Optional Clerk route overrides

## Database Setup

```bash
# Push schema to Neon PostgreSQL
npm run db:push

# Generate Drizzle migrations (if schema changes)
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with sample websites
npm run db:seed
```

## Admin & Organization Setup

### Admin Access

To grant a user access to `/admin`:

1. Open your Clerk Dashboard → **Users** → select a user
2. Go to the **Metadata** tab → **Public Metadata**
3. Set:
   ```json
   {
     "isAdmin": true
   }
   ```

### Organizations

1. Enable Organizations in your Clerk Dashboard
2. Users can switch between their Personal Account and Organizations in the header
3. Submissions created while an organization is active are linked to that organization and displayed on `/organization/[id]`

## Project Structure

```
├── app/                         # Next.js App Router pages & global styles
│   ├── admin/                   # Admin moderation dashboard
│   ├── explore/                 # Search, tag filters, sort & grid/feed views
│   ├── organization/[id]/       # Organization showcase pages
│   ├── products/[id]/           # Website detail page (by slug)
│   └── share/                   # Website submission page
├── components/                  # React components
│   ├── admin/                   # AdminDashboard, AdminProductCard
│   ├── home/                    # HeroSection, HeroSearch, Featured, RecentlyAdded
│   ├── organization/            # OrganizationSwitcher
│   ├── products/                # ProductCard, ProductFilters, ProductSubmitForm,
│   │                            # VoteButton, SiteFavicon, ShareButton
│   └── ui/                      # shadcn/ui primitives & common layout (Header, Footer)
├── db/                          # Drizzle schema, Neon client, and seed data
├── lib/                         # Shared helpers, types & server actions
│   ├── auth/                    # Admin & organization auth helpers
│   ├── products/                # Queries, Zod validation, voting & admin actions
│   └── site-preview.ts          # Domain parsing, slugify & deterministic themes
├── proxy.ts                     # Clerk route protection middleware
└── public/                      # Static assets
```

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run db:push` — Push Drizzle schema to database
- `npm run db:generate` — Generate Drizzle migrations
- `npm run db:migrate` — Apply Drizzle migrations
- `npm run db:seed` — Seed sample websites

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for Vercel, Railway, and Docker deployment checklists, [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines, and [SECURITY.md](SECURITY.md) for security practices.

## License

MIT
