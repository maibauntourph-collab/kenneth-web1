# Overview

This is a professional personal brand website for 박광섭 (Park Kwangseop), CEO of MyBAUN, a maritime industry expert with 20+ years of experience in cruise and shipping logistics. The website serves as a digital portfolio and business development platform, showcasing his expertise, services, and achievements in the maritime industry while providing contact and partnership opportunities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18 with TypeScript**: Component-based UI using functional components and hooks
- **Vite**: Modern build tool for fast development and optimized production builds
- **Tailwind CSS + shadcn/ui**: Utility-first CSS framework with a comprehensive component library
- **Wouter**: Lightweight client-side routing solution
- **TanStack Query**: Server state management for API calls and caching
- **React Hook Form + Zod**: Form handling with robust validation schemas

## Backend Architecture
- **Express.js with TypeScript**: RESTful API server with type safety
- **In-memory storage**: Development-ready data persistence using Map collections
- **JWT Authentication**: Token-based authentication for admin access
- **Zod validation**: Runtime type checking for API endpoints and data validation

## Database Schema
The application uses Drizzle ORM with PostgreSQL schema definitions for:
- **Users**: Authentication and role management
- **Profiles**: CEO profile information and contact details
- **Portfolios**: Project showcase with metadata and publishing status
- **Contact Messages**: Inquiry management system

## Authentication & Authorization
- **JWT-based authentication**: Secure token system for admin access
- **Role-based access control**: Admin-only routes for portfolio management
- **Protected API endpoints**: Middleware-based route protection
- **Session management**: Token storage and verification

## Content Management
- **Portfolio CRUD operations**: Full content management for projects
- **Contact message handling**: Inquiry collection and management
- **Publishing controls**: Content visibility management
- **Media handling**: Image and document management

## UI/UX Architecture
- **Responsive design**: Mobile-first approach with Tailwind breakpoints
- **Component composition**: Reusable UI components with shadcn/ui
- **Theme system**: Light/dark mode support with CSS custom properties
- **Accessibility**: ARIA labels and keyboard navigation support
- **Progressive Web App**: Manifest configuration for app-like experience

# External Dependencies

## Core Framework Dependencies
- **@radix-ui**: Unstyled, accessible UI primitives for complex components
- **@tanstack/react-query**: Server state synchronization and caching
- **@hookform/resolvers**: Form validation integration
- **wouter**: Lightweight routing for single-page application navigation

## Database & ORM
- **drizzle-orm**: Type-safe ORM for database operations
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **drizzle-zod**: Schema validation integration between Drizzle and Zod

## Authentication & Security
- **jsonwebtoken**: JWT token generation and verification
- **bcrypt**: Password hashing for secure authentication

## Development Tools
- **TypeScript**: Static type checking across the entire application
- **Vite**: Development server and build tool
- **ESLint & Prettier**: Code quality and formatting
- **PostCSS**: CSS processing pipeline

## UI Components & Styling
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Type-safe component variants
- **tailwind-merge**: Utility for merging Tailwind classes
- **lucide-react**: Icon library for consistent iconography

## Build & Deployment
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution for development
- **concurrently**: Parallel script execution for development workflow

## Optional Integrations
- **Google Analytics**: Web analytics (placeholder implementation)
- **SEO optimization**: Meta tags and sitemap generation
- **PDF generation**: Resume download functionality