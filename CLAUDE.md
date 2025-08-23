# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React + TypeScript + Vite application called "zetu" with a modern full-stack development setup including state management, styling, and accessible components.

## Development Commands

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production (runs TypeScript compiler and Vite build)
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview production build locally

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7 with @vitejs/plugin-react and @tailwindcss/vite
- **Styling**: Tailwind CSS (via Vite plugin)
- **State Management**: Redux Toolkit with RTK Query for data fetching
- **UI Components**: Radix UI for accessible primitives
- **Code Quality**: ESLint with TypeScript, React Hooks, and React Refresh plugins

## Architecture

### State Management
- **Redux Store**: Configured in `src/store/index.ts`
- **API Layer**: RTK Query setup in `src/store/api.ts` with example endpoints
- **Slices**: Feature-based slices in `src/store/slices/` (e.g., counterSlice)
- **Provider**: Redux Provider wraps app in `src/main.tsx`

### Styling
- **Tailwind CSS**: Imported via `@import "tailwindcss"` in `src/index.css`
- **Vite Plugin**: Configured in `vite.config.ts` with `@tailwindcss/vite`
- **Responsive Design**: Uses Tailwind's responsive utilities
- **Component Styling**: Utility-first approach with Tailwind classes

### Components
- **Radix UI**: Accessible component primitives for buttons, dialogs, etc.
- **TypeScript**: Full type safety throughout the component tree
- **Hooks**: Uses Redux hooks (`useSelector`, `useDispatch`) and RTK Query hooks

## Key Files

- `vite.config.ts` - Vite configuration with React and Tailwind plugins
- `src/main.tsx` - App entry point with Redux Provider
- `src/App.tsx` - Main component demonstrating the full stack
- `src/store/index.ts` - Redux store configuration
- `src/store/api.ts` - RTK Query API definitions
- `src/store/slices/` - Redux state slices

## Development Patterns

- Use RTK Query for all API calls and data fetching
- Create typed Redux slices with RTK's `createSlice`
- Style components with Tailwind utility classes
- Use Radix UI for accessible component primitives
- Follow TypeScript strict mode conventions