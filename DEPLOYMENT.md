# Deployment Checklist

## Pre-Deployment

### Environment Variables
- [ ] `DATABASE_URL` - Neon PostgreSQL connection string (production database)
- [ ] `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk publishable key
- [ ] `CLERK_SECRET_KEY` - Clerk secret key
- [ ] `NEXT_PUBLIC_APP_URL` - Your production domain (e.g., https://yourapp.com)
- [ ] `NODE_ENV` - Set to "production"

### Database
- [ ] Create production database on Neon
- [ ] Run migrations: `npm run db:push`
- [ ] (Optional) Seed initial data: `npm run db:seed`
- [ ] Verify database connection works

### Clerk Setup
- [ ] Configure production instance in Clerk dashboard
- [ ] Set up allowed domains/redirect URLs
- [ ] Configure OAuth providers (if using)
- [ ] Enable organizations feature
- [ ] Configure email/SMS providers
- [ ] Set up webhooks (if needed)
- [ ] Make at least one user admin (set `isAdmin: true` in public metadata)

### Code
- [ ] All TypeScript errors fixed
- [ ] All console.errors handled
- [ ] Remove any debugging code
- [ ] Test all major features:
  - [ ] User registration/login
  - [ ] Product submission
  - [ ] Voting (upvote/downvote)
  - [ ] Search and filtering
  - [ ] Organization switching
  - [ ] Admin dashboard
  - [ ] Error pages (404, 500)

### Performance
- [ ] Run production build: `npm run build`
- [ ] Check bundle size
- [ ] Verify images are optimized
- [ ] Test loading speeds

### Security
- [ ] Environment variables are not committed to git
- [ ] API routes are protected with authentication
- [ ] Admin routes require admin check
- [ ] SQL injection protection (Drizzle ORM handles this)
- [ ] XSS protection (React handles this)
- [ ] CSRF protection (Next.js handles this)

## Deployment Steps (Vercel)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for production"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select the project

3. **Configure Environment Variables**
   - Add all environment variables from checklist above
   - Make sure to use production values

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Vercel will automatically build and deploy

5. **Post-Deployment**
   - [ ] Test the live site
   - [ ] Check all features work
   - [ ] Verify database connections
   - [ ] Test authentication flow
   - [ ] Try submitting a product
   - [ ] Test voting system
   - [ ] Verify admin access
   - [ ] Test organization features

## Deployment Steps (Other Platforms)

### Railway
```bash
# Install Railway CLI
npm install -g railway

# Login
railway login

# Link project
railway link

# Add environment variables
railway variables set DATABASE_URL=your_value
railway variables set NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_value
railway variables set CLERK_SECRET_KEY=your_value

# Deploy
railway up
```

### Docker (Self-hosted)
```dockerfile
# Create Dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Post-Deployment Monitoring

- [ ] Set up error tracking (e.g., Sentry)
- [ ] Set up analytics (e.g., Vercel Analytics, Google Analytics)
- [ ] Monitor database performance
- [ ] Set up uptime monitoring
- [ ] Configure custom domain (if needed)
- [ ] Set up SSL certificate (automatic on Vercel)

## Ongoing Maintenance

- [ ] Regular database backups
- [ ] Monitor error logs
- [ ] Update dependencies regularly
- [ ] Review and moderate submitted products
- [ ] Monitor user feedback
- [ ] Scale database as needed

## Domain Configuration

If using custom domain:
1. Add domain in Vercel/hosting platform
2. Update DNS records:
   - A record or CNAME pointing to hosting platform
3. Wait for DNS propagation (up to 48 hours)
4. Update `NEXT_PUBLIC_APP_URL` environment variable
5. Update Clerk allowed domains
6. Verify SSL certificate

## Rollback Plan

If something goes wrong:
1. Check Vercel/platform logs for errors
2. Verify environment variables are correct
3. Check database connection
4. If needed, rollback to previous deployment in Vercel dashboard
5. Fix issues locally and redeploy

## Support Contacts

- Projekts. Support: Contact your team
- Vercel Support: https://vercel.com/support
- Neon Support: https://neon.tech/docs/introduction
- Clerk Support: https://clerk.com/support
- Next.js Issues: https://github.com/vercel/next.js/issues
