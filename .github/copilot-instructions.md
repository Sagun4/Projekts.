# Projekts. - AI Coding Instructions

## Project Overview

**Projekts.** is a Next.js 16 product discovery platform with community voting, organization support, and admin moderation. Users submit products, vote on them, and discover trending items—similar to ProductHunt.

### Tech Stack
- **Framework**: Next.js 16 (App Router, Server Components)
- **Database**: Neon PostgreSQL + Drizzle ORM
- **Auth**: Clerk (users + organizations)
- **Validation**: Zod schemas
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Forms**: React Hook Form + Zod resolvers

## Architecture Essentials

### Data Model
Three core tables (`db/schema.ts`):
- **products**: Core product info (name, slug, tagline, description, tags, voteCount, status)
- **votes**: User voting history (userId, productId, voteType: 'up'|'down')
- **Key fields**: 
  - `status: 'pending'|'approved'|'rejected'` (admin moderation)
  - `userId`: Clerk user ID (author)
  - `organizationId`: Clerk org ID (for org-scoped product queries)
  - `slug`: URL-friendly identifier (unique, lowercase + hyphens only)

### Authentication Patterns
- **User context**: Always fetch from `await auth()` in Server Actions (returns `userId`, `orgId`, `orgRole`)
- **Admin check**: Use `isAdmin()` helper in `lib/auth/admin.ts` (checks `user.publicMetadata.isAdmin`)
- **Org context**: Use `getCurrentOrganization()` in `lib/auth/organization.ts` (returns `organizationId`, `role`, `isOrgMember`, `isOrgAdmin`)

### Server Actions & Validation Pattern
All product mutations use this pattern (see `lib/products/product-actions.ts`):
```typescript
"use server";
// 1. Validate with Zod schema from product-validation.ts
// 2. Check auth + permissions
// 3. Perform DB operation with Drizzle
// 4. Return { success, error, fieldErrors } or data
// 5. Call revalidatePath() to update UI
```

### Component Organization
- **`components/ui/`**: shadcn/ui reusable components (button, card, form, input, select, etc.)
- **`components/ui/common/`**: Layout (header, footer, sectionHeader)
- **`components/products/`**: Product-specific (product-card, product-filters, productsubmitform, vote-button)
- **`components/admin/`**: Admin dashboard components
- **`components/home/`**: Home page sections

### Routing & Pages
- `/`: Home (featured + recently added products)
- `/products`: Product listing (grid, filters, sorting)
- `/products/[id]`: Product detail page
- `/admin`: Admin dashboard (moderation queue)
- `/organization/[id]`: Organization products
- `/explore`: Advanced search/filtering
- `/share`: Social sharing

## Developer Workflows

### Setup
```bash
npm install
cp .env.example .env.local  # Add DATABASE_URL, CLERK_PUBLISHABLE_KEY, CLERK_SECRET_KEY
npm run db:push             # Sync schema to database
npm run db:seed             # Optional: load sample data
npm run dev                 # Start dev server
```

### Database Commands
```bash
npm run db:push      # Push schema changes to database
npm run db:generate  # Generate new migrations
npm run db:migrate   # Run pending migrations
npm run db:studio    # Open Drizzle Studio UI (localhost:3307)
npm run db:seed      # Seed sample data
```

### Build & Deployment
```bash
npm run build        # Production build (Next.js optimization)
npm start           # Run production server
npm run lint        # Run ESLint
```

## Coding Conventions

### Zod Validation
Always define schemas in `lib/products/product-validation.ts`. Example:
- Use `.min()`, `.max()`, `.regex()` for field constraints
- `.optional()` for non-required fields
- Export `type ProductFormData = z.infer<typeof productSchema>`

### API Conventions
- **Mutations**: Use Server Actions with `"use server"` directive
- **Queries**: Prefer Drizzle ORM directly in components or async Server Components
- **Error handling**: Return `{ success: false, error: "message" }` from actions
- **Caching**: Call `revalidatePath()` after mutations

### Component Patterns
- **Server Components default**: Use async components for data fetching (no client overhead)
- **"use client" sparingly**: Only for interactivity (voting, form submission)
- **Suspense boundaries**: Wrap async sections in `<Suspense fallback={<Skeleton/>}>`
- **Skeleton patterns**: See `app/page.tsx` for reusable skeleton components

### Styling Conventions
- Tailwind CSS utility classes (no custom CSS)
- Color scheme: `bg-muted`, `text-muted-foreground`, `bg-secondary`
- Spacing: `gap-4`, `p-6`, `mb-3` (consistent 4px grid)
- Responsive: Mobile-first, use `md:`, `lg:` breakpoints
- Transitions: `transition-colors duration-200` for hover/interactive states

### TypeScript Patterns
- Strict mode enabled (`strict: true` in tsconfig.json)
- Interface props for components (not inline `React.FC<>`)
- Infer types from Zod schemas with `z.infer<typeof schema>`
- Path alias `@/` maps to workspace root

## Integration Points

### Clerk Authentication
- **Protected routes**: Wrap pages in Clerk middleware (already in layout)
- **User data**: Fetch from `await currentUser()` in Server Components
- **Org features**: Use `orgId` and `orgRole` from `await auth()`
- **Metadata**: Check `user.publicMetadata.isAdmin` for admin privileges

### Drizzle Database Operations
- **Imports**: `import { db } from "@/db"`
- **Queries**: `await db.select().from(products).where(...)`
- **Mutations**: `await db.insert(products).values(...)`, `await db.update(...)`
- **Joins**: Use Drizzle's relation helpers where defined
- **Indexes**: Leverage `statusIdx`, `organizationIdx` in WHERE clauses

### Form Submission Flow
1. Component renders form with React Hook Form + Zod resolver
2. User submits → Server Action called with validated data
3. Action performs DB operation + auth check
4. Returns `{ success, error, fieldErrors }`
5. Client revalidates UI with `revalidatePath()`

## Critical Files Reference

| File | Purpose |
|------|---------|
| `db/schema.ts` | Database schema definition (products, votes tables) |
| `lib/products/product-validation.ts` | Zod validation schemas |
| `lib/products/product-actions.ts` | Server Actions for product CRUD |
| `lib/auth/admin.ts` | Admin permission checks |
| `lib/auth/organization.ts` | Organization context helpers |
| `components/products/productsubmitform.tsx` | Product submission form component |
| `next.config.ts` | Next.js configuration (caching, headers, images) |

## Common Tasks

**Add new product field**:
1. Update `products` table in `db/schema.ts`
2. Run `npm run db:generate` then `npm run db:push`
3. Add field to `productSchema` in `product-validation.ts`
4. Update `ProductFormData` type (auto-inferred)
5. Handle field in product components and Server Actions

**Add new sorting/filter option**:
- Use Drizzle's `order()` and `where()` in product query action
- Example: `db.select().from(products).where(eq(products.status, 'approved')).orderBy(desc(products.voteCount))`

**Protect admin routes**:
- Call `await requireAdmin()` at top of Server Component or Server Action
- Check returns from `isAdmin()` before rendering admin content

**Handle user vote**:
- Check existing vote: `db.select().from(votes).where(and(eq(votes.userId, userId), eq(votes.productId, productId)))`
- Insert/update vote in `votes` table
- Increment/decrement `voteCount` on product
