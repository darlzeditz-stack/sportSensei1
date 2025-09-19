# SportSensei V2 - AI-Powered Accessible Sports Coaching Platform

## Overview

SportSensei V2 is an AI-powered sports coaching platform designed for athletes of all abilities, with a strong focus on accessibility and inclusivity. The application provides personalized feedback on sports technique through video analysis, featuring category-based training for both traditional athletes and those with various disabilities. Users can upload videos of their performances, receive AI-generated feedback on form and technique, and compete on category-specific leaderboards.

The platform supports multiple sports categories including traditional events (High Jump, Shot Put, Javelin Throw) and adaptive sports for different disability types (Wheelchair Racing, Goalball, Audio-based Target Throw). The core mission is to make sports coaching accessible to everyone through intelligent analysis and adaptive user interfaces.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built with **React 18** using **TypeScript** and **Vite** as the build tool. The UI framework leverages **shadcn/ui** components built on top of **Radix UI** primitives, providing a comprehensive component library with excellent accessibility features. **Tailwind CSS** handles styling with a custom design system that includes both light and dark themes.

**State Management**: Uses React's built-in state management with **TanStack Query** (React Query) for server state management, caching, and data synchronization. Local state is managed through React hooks with localStorage for user preferences.

**Routing & Navigation**: The application uses a step-based navigation system with conditional rendering rather than traditional routing, allowing for a guided user experience through username entry, category selection, game selection, video upload, and feedback display.

### Backend Architecture
The server is built with **Express.js** and **TypeScript**, following a RESTful API design pattern. The architecture separates concerns through distinct layers:

- **Routes Layer**: Handles HTTP requests and responses for users, scores, and leaderboard data
- **Storage Layer**: Implements the repository pattern with an interface-based approach for data operations
- **Database Layer**: Uses **Drizzle ORM** for type-safe database operations

**API Endpoints**:
- User management (`/api/users`)
- Score submission and retrieval (`/api/scores`) 
- Leaderboard data (`/api/scores` with filtering)

### Data Storage Solutions
**Primary Database**: **PostgreSQL** with **Neon Database** as the hosting provider, chosen for its serverless capabilities and excellent performance for read-heavy workloads like leaderboards.

**ORM**: **Drizzle ORM** provides type-safe database operations with compile-time query validation. The schema includes:
- Users table with category and disability type classification
- Scores table with detailed performance metrics (form, power, position scores)
- Relational mapping between users and their performance history

**Local Storage**: Username and user preferences are cached in browser localStorage for improved user experience.

### Authentication and Authorization
The current implementation uses a simplified authentication model with username-based identification stored locally. Users are created and retrieved based on username rather than traditional authentication flows, optimized for quick onboarding and accessibility.

**Security Considerations**: The system is designed to be extended with proper authentication mechanisms (OAuth, JWT) while maintaining the current user experience flow.

### Component Architecture
The UI follows a modular component architecture with clear separation of concerns:

**Layout Components**: Header, navigation, and theme management
**Feature Components**: Category selection, game selection, video upload, feedback display
**UI Components**: Comprehensive shadcn/ui component library with custom styling
**Example Components**: Development-time component previews for rapid prototyping

**Design System**: Implements a comprehensive design system with consistent spacing, typography (Inter font family), and color schemes optimized for accessibility. Supports both light and dark themes with automatic system preference detection.

### Video Processing Architecture
**Frontend Upload**: Uses react-dropzone for drag-and-drop video upload with progress tracking
**File Handling**: Currently implements mock video processing - designed to integrate with AI video analysis services
**Feedback Generation**: Structured feedback system with categorical scoring (form, power, position) and detailed textual feedback

## External Dependencies

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **@neondatabase/serverless**: WebSocket-based database connectivity optimized for serverless environments

### UI and Styling Framework
- **shadcn/ui**: Component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and customization
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **TanStack Query**: Server state management and caching
- **Drizzle ORM**: Type-safe database operations and schema management
- **Drizzle Zod**: Schema validation integration

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety and developer experience
- **ESBuild**: Fast JavaScript bundler for production builds

### Form and File Handling
- **React Hook Form**: Form state management and validation
- **@hookform/resolvers**: Validation schema integration
- **react-dropzone**: File upload with drag-and-drop functionality

### UI Enhancement Libraries
- **class-variance-authority**: Type-safe CSS class composition
- **date-fns**: Date manipulation and formatting
- **embla-carousel-react**: Accessible carousel components

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### Development Utilities
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment