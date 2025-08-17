# KING METAL - Express + React Application

## Overview

KING METAL is a full-stack web application built with Express.js backend and React frontend, designed as a marketing website for an aluminum and metal company in Egypt. The application features a modern, metallic-themed design with RTL (right-to-left) Arabic language support and interactive door animations. The project uses a monorepo structure with TypeScript throughout and integrates with PostgreSQL database through Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Vite Build System**: Fast development server and optimized production builds
- **ShadCN/UI Components**: Comprehensive UI component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom metallic theme and RTL support
- **Framer Motion**: Animation library for interactive door sections and smooth transitions
- **React Router (Wouter)**: Lightweight client-side routing
- **TanStack Query**: Server state management and data fetching

### Backend Architecture
- **Express.js**: RESTful API server with middleware support
- **TypeScript**: Type-safe server-side development
- **Session Management**: PostgreSQL session storage with connect-pg-simple
- **Error Handling**: Centralized error handling middleware
- **Development Tools**: Hot reload with Vite integration in development mode

### Data Storage
- **PostgreSQL Database**: Primary data storage with Neon Database integration
- **Drizzle ORM**: Type-safe database queries and schema management
- **Database Migrations**: Automated schema versioning through Drizzle Kit
- **Memory Storage Fallback**: In-memory storage interface for development/testing

### Component Design System
- **Modular UI Components**: Reusable components in `client/src/components/ui/`
- **Custom Components**: Business-specific components like CrownLogo, DoorSection, Navbar, Footer
- **Responsive Design**: Mobile-first approach with RTL language support
- **Accessibility**: ARIA labels and semantic HTML structure

### Development Workflow
- **Monorepo Structure**: Shared schema and types between client and server
- **Path Aliases**: Clean import paths using TypeScript path mapping
- **Development Server**: Integrated Vite development server with Express backend
- **Production Build**: Optimized bundling with esbuild for server and Vite for client

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Connection Pooling**: Built-in connection management for serverless environments

### UI Framework
- **Radix UI**: Comprehensive set of accessible React components
- **Tailwind CSS**: Utility-first styling with PostCSS processing
- **Lucide Icons**: Consistent icon system throughout the application

### Development Tools
- **Replit Integration**: Development environment optimizations and debugging tools
- **TypeScript**: Static type checking across the entire application
- **ESLint/Prettier**: Code formatting and linting (implied by TypeScript setup)

### Animation and Interactions
- **Framer Motion**: Smooth animations for door interactions and page transitions
- **Embla Carousel**: Touch-friendly carousel components

### Form Handling
- **React Hook Form**: Performant form management with validation
- **Zod**: Schema validation integrated with Drizzle ORM

### Build and Deployment
- **Vite**: Fast development and optimized production builds
- **esbuild**: Fast JavaScript bundling for server-side code
- **PostCSS**: CSS processing with Tailwind and Autoprefixer