# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a multi-app Vite monorepo called "zetu" with two separate applications that share components and configurations but have independent state management and deployment.

## Monorepo Structure

```
zetu/
├── packages/
│   ├── shared/                    # Shared components and utilities
│   ├── customer-portal/           # Customer-facing application
│   └── product-portal/            # Product team application
├── shared-config/                 # Shared configuration files
├── dist/                          # Build outputs
│   ├── customer-portal/
│   └── product-portal/
└── package.json                   # Root workspace manager
```

## Development Commands

**Multi-App Commands:**
- `npm run dev:customer` - Start customer portal (port 5173)
- `npm run dev:product` - Start product portal (port 5174)
- `npm run dev:all` - Start both applications concurrently
- `npm run build:customer` - Build customer portal
- `npm run build:product` - Build product portal
- `npm run build:all` - Build both applications
- `npm run lint:customer` - Lint customer portal
- `npm run lint:product` - Lint product portal
- `npm run lint:all` - Lint both applications

## Required Quality Checks

**IMPORTANT**: After completing any task or making code changes, you MUST run these commands to ensure code quality:

1. `npm run build:all` - Verify TypeScript compilation and production build succeed for both apps
2. `npm run lint:all` - Ensure all ESLint rules pass with no errors for both apps

If either command fails, fix the issues before considering the task complete. Never leave the codebase in a broken state.

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7 with @vitejs/plugin-react and @tailwindcss/vite
- **Styling**: Tailwind CSS (via Vite plugin)
- **State Management**: Redux Toolkit with RTK Query for data fetching (independent per app)
- **UI Components**: Shared component library using Radix UI primitives
- **Monorepo**: NPM workspaces with shared configurations
- **Code Quality**: ESLint with TypeScript, React Hooks, and React Refresh plugins

## Architecture

### Shared Package (`packages/shared/`)
- **Components**: Reusable UI components (Button, Badge, Card, etc.)
- **Store Templates**: Base store configuration patterns and utilities
- **Utils**: Common utilities like className merging (`cn`)
- **Styles**: Shared Tailwind CSS base styles
- **Types**: Common TypeScript interfaces and types

### Independent Applications

**Customer Portal (`packages/customer-portal/`):**
- Customer-specific state management and API endpoints
- Customer-focused UI and workflows
- Independent deployment and build process
- Port 5173 for development

**Product Portal (`packages/product-portal/`):**
- Product team-specific state management and admin endpoints
- Internal tools and analytics dashboard
- Independent deployment and build process
- Port 5174 for development

### State Management Strategy
- **Shared Patterns**: Store configuration templates and utilities
- **Independent State**: Each app has its own Redux store instance
- **Separate APIs**: Different base URLs and endpoints per application
- **No Shared Runtime State**: Applications are completely independent

### Shared Configuration
- **TypeScript**: Base config in `shared-config/tsconfig.base.json`
- **ESLint**: Shared rules in `shared-config/eslint.config.js`
- **Vite**: Base configuration in `shared-config/vite.config.base.ts`
- **Tailwind**: Shared styles in `packages/shared/styles/`

## Key Files

**Root Level:**
- `package.json` - Workspace configuration and multi-app scripts
- `shared-config/` - Shared configuration files

**Shared Package:**
- `packages/shared/components/` - Reusable UI components
- `packages/shared/store/` - Store templates and utilities
- `packages/shared/index.ts` - Main exports

**Each Application:**
- `packages/[app]/src/store/index.ts` - App-specific store configuration
- `packages/[app]/src/store/api.ts` - App-specific RTK Query setup
- `packages/[app]/src/App.tsx` - Main app component
- `packages/[app]/vite.config.ts` - App-specific Vite config

## Development Patterns

**Shared Components:**
- Import from `@shared` package using workspace alias
- Components are stateless and accept props
- Consistent design system across applications

**State Management:**
- Use store templates from shared package for consistency
- Each app manages its own state independently
- Use RTK Query with app-specific base URLs

**Styling:**
- Use shared Tailwind classes and components
- Customize themes per application while maintaining consistency
- Import shared styles: `import '@shared/styles/index.css'`

**Quality Assurance:**
- Always test both applications after changes
- Use workspace commands for multi-app operations
- Maintain TypeScript strict mode across all packages