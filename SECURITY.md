# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability, please report it responsibly:

1. **Do NOT** open a public GitHub issue
2. Email the maintainers directly or use GitHub's private vulnerability reporting
3. Include detailed steps to reproduce the vulnerability
4. Allow reasonable time for the issue to be addressed before public disclosure

## Security Best Practices

This project follows these security practices:

### Authentication
- All authentication handled by Clerk (industry-standard OAuth provider)
- No passwords stored in our database
- Session management handled securely by Clerk

### Database
- Parameterized queries via Drizzle ORM (prevents SQL injection)
- Database credentials stored in environment variables
- Connection uses SSL/TLS encryption

### Data Validation
- All user inputs validated with Zod schemas
- Server-side validation on all mutations
- Type-safe database operations with TypeScript

### Authorization
- Admin routes protected with server-side checks
- Organization membership verified before access
- User ownership verified before mutations

## Environment Variables

Never commit sensitive values. Required secrets:
- `DATABASE_URL` - Database connection string
- `CLERK_SECRET_KEY` - Clerk API secret

These should only be set in:
- `.env.local` (local development)
- Environment variables in your deployment platform
