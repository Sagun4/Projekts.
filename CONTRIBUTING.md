# Contributing to Projekts.

Thank you for your interest in contributing to Projekts.! This document provides guidelines and instructions for contributing.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/projet.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Copy environment variables: `cp .env.example .env.local`
6. Start the development server: `npm run dev`

## Development Guidelines

### Code Style

- Use TypeScript for all new code
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Keep components small and focused

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: format code (no logic changes)
refactor: restructure code
test: add or update tests
chore: maintenance tasks
```

### Pull Request Process

1. Check for TypeScript errors: `npx tsc --noEmit`
2. Run the linter: `npm run lint`
3. Ensure your code builds without errors: `npm run build`
4. Update documentation if needed
5. Create a pull request with a clear description
6. Link any related issues

### Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # React components
│   ├── ui/                # shadcn/ui components
│   └── [feature]/         # Feature-specific components
├── db/                     # Database schema and seeds
├── lib/                    # Utility functions and server actions
│   ├── auth/              # Authentication helpers
│   └── products/          # Product-related logic
└── public/                 # Static assets
```

### Key Patterns

- **Server Components**: Default for data fetching
- **Client Components**: Only when interactivity is needed (use `"use client"`)
- **Server Actions**: For mutations (use `"use server"`)
- **Zod Validation**: All form inputs validated with Zod schemas

## Testing

Before submitting a PR:

1. Test your changes locally
2. Check for TypeScript errors: `npx tsc --noEmit`
3. Run the linter: `npm run lint`
4. Verify the build succeeds: `npm run build`
5. Test on different screen sizes (mobile, tablet, desktop)

## Questions?

Open an issue for any questions or concerns.
