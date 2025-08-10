# Productivity Bot - Personal Productivity Assistant

## Overview

Productivity Bot is a full-stack web application designed to help users boost their productivity through personalized tips, habit tracking, and achievement rewards. The application features an interactive AI-style bot interface that delivers productivity advice across various categories like time management, focus, organization, wellness, and technology. Users can save favorite tips, track their progress, earn achievements, and maintain productivity streaks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React + TypeScript**: Modern React application with TypeScript for type safety
- **Vite**: Fast build tool and development server for optimal developer experience
- **Wouter**: Lightweight client-side routing library replacing React Router
- **TanStack Query**: Powerful data fetching and caching library for server state management
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Shadcn/ui**: High-quality component library built on Radix UI primitives
- **Component Structure**: Modular component architecture with reusable UI components and feature-specific components

### Backend Architecture
- **Express.js**: Node.js web framework handling API routes and middleware
- **TypeScript**: Full-stack type safety with shared schema definitions
- **RESTful API**: Standard REST endpoints for CRUD operations on tips, progress, favorites, and achievements
- **In-Memory Storage**: MemStorage class providing a simple data persistence layer (ready for database migration)
- **Session Management**: Basic session handling with default user approach for simplified user management

### Database Schema Design
- **Users**: User authentication and profile information
- **Tips**: Productivity tips with content, category, and metadata
- **User Progress**: Tracking user metrics (tips read, streak, implemented tips)
- **Favorites**: User's saved tips for quick access
- **Achievements**: Gamification system with unlockable rewards
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL support
- **Schema Validation**: Zod integration for runtime type checking and validation

### State Management
- **Client State**: React useState and useEffect for local component state
- **Server State**: TanStack Query for API data fetching, caching, and synchronization
- **Local Storage**: Browser storage for recent tips and user preferences
- **Optimistic Updates**: Immediate UI feedback with server synchronization

### UI/UX Design Patterns
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints
- **Interactive Bot**: Animated robot character as the primary interface element
- **Progress Tracking**: Visual indicators for user achievements and streaks
- **Category System**: Color-coded organization for different tip types
- **Gamification**: Achievement system with progress bars and unlock notifications

### Build and Development
- **Monorepo Structure**: Shared code between client and server with TypeScript path mapping
- **Development**: Hot module replacement with Vite for fast development cycles
- **Production Build**: Optimized bundles with ESBuild for server and Vite for client
- **Type Checking**: Comprehensive TypeScript configuration across the entire codebase

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Neon Database serverless driver for PostgreSQL connections
- **drizzle-orm**: Type-safe ORM for database operations and migrations
- **drizzle-kit**: Database migration and schema management tools

### UI Component Libraries
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives
- **@tanstack/react-query**: Server state management and data synchronization
- **class-variance-authority**: Utility for creating variant-based component APIs
- **cmdk**: Command palette component for search functionality

### Development and Build Tools
- **@vitejs/plugin-react**: Vite plugin for React support
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment
- **esbuild**: Fast JavaScript bundler for production builds

### Utility Libraries
- **clsx & tailwind-merge**: Utility functions for conditional CSS class names
- **date-fns**: Modern JavaScript date utility library
- **zod**: TypeScript-first schema validation library
- **wouter**: Minimalist routing library for React applications

### Session and Storage
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Local Storage API**: Browser storage for user preferences and recent activity