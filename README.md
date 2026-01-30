# Projekts. - Product Discovery Platform

A modern product discovery and voting platform built with Next.js 16, featuring authentication, organization support, and admin moderation.

🔗 **Live Demo**: [projekts-web.vercel.app](https://projekts-web.vercel.app/)

## Features

- 🚀 **Product Submission** - Users can submit and share products
- 👍 **Voting System** - Upvote/downvote products
- 🔍 **Search & Filter** - Advanced search with multiple sort options
- 🏢 **Organization Support** - Multi-organization product management via Clerk
- 👤 **User Authentication** - Secure authentication with Clerk
- 🛡️ **Admin Dashboard** - Moderate and manage submitted products
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Server Components** - Optimized with Next.js App Router

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: Neon PostgreSQL + Drizzle ORM
- **Authentication**: Clerk
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Neon PostgreSQL database
- A Clerk account

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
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

Edit `.env.local` and add your credentials:
- `DATABASE_URL` - Your Neon PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - From Clerk dashboard
- `CLERK_SECRET_KEY` - From Clerk dashboard

4. Run database migrations:
```bash
npm run db:push
```

5. (Optional) Seed the database:
```bash
npm run db:seed
```

6. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Environment Variables

Required environment variables (see `.env.example`):

- `DATABASE_URL` - Neon PostgreSQL connection string
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk public key
- `CLERK_SECRET_KEY` - Clerk secret key

## Database Setup

The app uses Drizzle ORM with PostgreSQL. To set up:

```bash
# Push schema to database
npm run db:push

# Generate migrations (if needed)
npm run db:generate

# Run migrations
npm run db:migrate

# Seed database with sample data
npm run db:seed
```

## Admin Setup

To make a user an admin:

1. Go to your Clerk dashboard
2. Navigate to Users
3. Select the user
4. Go to "Metadata" tab
5. Add to Public Metadata:
```json
{
  "isAdmin": true
}
```

## Organization Setup

Organizations are automatically supported via Clerk:

1. Enable organizations in your Clerk dashboard
2. Users can create/join organizations
3. Products are automatically linked to the active organization
4. Each organization gets its own page at `/organization/[id]`

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── admin/             # Admin dashboard
│   ├── explore/           # Browse all products
│   ├── organization/      # Organization pages
│   ├── products/          # Product pages
│   └── share/             # Submit product
├── components/            # React components
│   ├── admin/            # Admin components
│   ├── home/             # Homepage sections
│   ├── organization/     # Organization components
│   ├── products/         # Product components
│   └── ui/               # UI components (shadcn)
├── db/                    # Database configuration
│   ├── schema.ts         # Database schema
│   └── seed.ts           # Seed data
└── lib/                   # Utility functions
    ├── auth/             # Authentication helpers
    └── products/         # Product actions & queries
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

Make sure to:
1. Set all environment variables
2. Run database migrations
3. Configure proper domains in Clerk

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push schema to database
- `npm run db:generate` - Generate migrations
- `npm run db:migrate` - Run migrations
- `npm run db:seed` - Seed database

## License

MIT

## Support

For issues and questions, please open an issue on GitHub.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
