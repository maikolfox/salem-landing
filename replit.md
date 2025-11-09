# SALEM+ Financial Technology Platform

## Overview

SALEM+ is a fintech platform designed to bridge the gap between informal entrepreneurs in Africa and financial institutions. The platform focuses on empowering underserved communities, particularly women in the agricultural sector, by facilitating access to microfinance services. It operates as a two-sided marketplace connecting field agents who collect loan applications with financial institutions that provide funding.

The system consists of a React-based landing page with a contact form that integrates with AWS API Gateway for email communications. The architecture is designed for both local development and static deployment to AWS S3.

## Recent Changes

**Problem & Solution Layout Update (October 2025):**
- Redesigned Problem and Solution sections with Apollo-style image/text layout
- ProblemSection: 2-column layout with text left, image right (vertical format 3:4 mobile, 4:5 desktop)
- SolutionSection: 2-column layout with image left, text right (vertical format 3:4 mobile, 4:5 desktop)
- Added rounded-3xl corners with flat design (no shadows) for modern look
- Implemented conditional placeholders that only show when images are missing
- Real farmer photos now integrated (problem-farmers.jpg, solution-farmers.jpg)
- Optimized images: ~600KB each for fast loading
- Slide-in animations from left/right for engaging user experience
- Fully responsive with proper stacking order on mobile devices
- Hero uses Impact section background image with dark overlay (50%) for text readability

**Hero Redesign (October 2025):**
- Complete hero redesign inspired by hara.ag minimalist approach
- Removed all CTA buttons from hero section for clean, focused messaging
- Kept gradient mauve background with subtle animated elements
- Updated tagline to emphasize blockchain technology and farmer equity
- Pure content-first approach: title and subtitle only, no distractions

**CTA Simplification (October 2025):**
- Removed all "Demander une démo" buttons across the site
- Unified call-to-action to single "Contactez-nous" button
- CTASection "Institutions financières" card updated to use "Contactez-nous"
- Removed legacy DemoButton component (no longer needed)
- All CTAs now point to #contact section for consistent user journey

**Major Design Overhaul (October 2025):**
- Complete redesign to neutral, image-free aesthetic inspired by eratani.co.id/en
- Removed all decorative images, focusing on content and theme colors only
- Maintained SALEM's mauve/purple (#B783A9) brand identity throughout
- New content structure: Problem → Solution → How It Works → Technology → Results → Stats → Impact → CTAs
- Clean card-based layouts with iconography from Lucide React
- Alternating section backgrounds (white, gray-50, gradient backgrounds)
- Enhanced visual hierarchy with bold typography and generous spacing
- Focus on data and statistics rather than visual imagery
- ImpactSection now features user-provided background image with mauve overlay

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Tailwind CSS for styling with custom theme configuration
- Framer Motion for animations and transitions
- Shadcn/ui component library built on Radix UI primitives
- React Hook Form with Zod for form validation
- Wouter for lightweight client-side routing

**Design Patterns:**
- Component-based architecture with separation of layout, sections, and UI components
- Custom hooks for reusable logic (intersection observer, mobile detection, toast notifications)
- Configuration-based theming using CSS variables
- Responsive design with mobile-first approach
- Clean, spacious design aesthetic with generous white space
- Alternating backgrounds (white/gray-50) for visual rhythm

**Landing Page Sections:**
1. **NewHeroSection** - Minimalist gradient hero (mauve theme) inspired by hara.ag with tagline "Rendre visibles ceux qui nourrissent le monde" and blockchain-focused subtitle, no CTA buttons
2. **ProblemSection** - Apollo-style 2-column layout (text left, image right) explaining farmer challenges with financial access. Features AlertCircle icon, dual paragraphs, and rounded image placeholder
3. **SolutionSection** - Apollo-style 2-column layout (image left, text right) presenting Salem's data transformation solution. Features Lightbulb icon, detailed description, and responsive ordering
4. **NewHowItWorksSection** - 3-step process cards: Enrôlement, Journal de campagne, Scoring & analyse
5. **AppScreenshotsSection** - 4 app screenshots in pill/card design showcasing key features
6. **NewTechnologySection** - Dark gradient section showcasing AI predictive engine and Blockchain traceability
7. **ResultsSection** - 3 beneficiary cards: Producteurs, Institutions financières, Organismes publics
8. **StatsSection** - 4 key statistics: 300 producers, 60% women, 2 premium partners, 2 financial institutions
9. **VideoTestimonialsSection** - Video testimonials from producers and partners with play functionality
10. **ImpactSection** - 4 impact pillars on gradient background: Revenue stabilization, Women empowerment, Community strengthening, Food security
11. **CTASection** - 4 audience-specific call-to-action cards with unique gradients and action links
12. **ContactSection** - Contact form with AWS API Gateway integration

**Key Architectural Decisions:**
- Single-page application (SPA) structure focused on a landing page
- Hybrid design approach: primarily color/gradient-based with strategic real imagery in key sections (Problem, Solution, Impact)
- Animation system using Framer Motion with intersection observers for scroll-triggered effects
- Form submission handles both local API endpoints and direct AWS API Gateway integration
- Color scheme: #B783A9 (mauve) for primary brand color, complemented by gradient variations
- Icon-based visual communication using Lucide React icons
- Card-based layout pattern for consistent section structure
- Alternating section backgrounds (white/gray-50) with strategic image integration
- Conditional image loading with elegant fallback placeholders

### Backend Architecture

**Server Setup:**
- Express.js server for local development
- Minimal backend footprint - primarily serves as a proxy during development
- Production build creates static assets for S3 deployment

**API Structure:**
- Single `/api/contact` endpoint for form submissions
- Validation using Zod schemas
- Email service abstraction for AWS integration

**Key Architectural Decisions:**
- Backend is optional - application can run entirely client-side in production
- API Gateway URL configurable via environment variables for different deployment contexts
- Dual-mode operation: local Express server for development, direct API Gateway calls in production

### Data Storage Solutions

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL (Neon serverless)
- Schema defines basic user table structure
- Database is currently optional for the landing page functionality
- Migration system in place using drizzle-kit

**Key Architectural Decisions:**
- Database setup prepared but not actively used by current landing page
- Placeholder schema allows for future expansion
- WebSocket-based connection for serverless PostgreSQL

### Build and Deployment System

**Development:**
- Multiple start scripts for different scenarios (vite-only, dev with server)
- Hot module replacement (HMR) enabled
- Local environment configuration via `.env` files

**Production:**
- Vite builds optimized static assets to `dist/public`
- Standalone HTML versions available for direct deployment
- S3 deployment scripts with CORS configuration
- Environment-specific configuration injection via `env.js`

**Key Architectural Decisions:**
- Supports multiple deployment targets (local, Replit, S3)
- Static site generation optimized for CDN delivery
- Path aliasing for clean imports (@/, @db, @shared, @assets)

## External Dependencies

### AWS Services

**API Gateway:**
- Primary integration point for contact form submissions
- URL: `https://k39yt11vf6.execute-api.eu-west-1.amazonaws.com/v1/send-email`
- Handles email delivery without requiring backend infrastructure
- Configurable via environment variables and runtime configuration

**S3 Bucket:**
- Static website hosting for production deployment
- CORS configuration for API Gateway communication
- Deployment automation via shell scripts

### Third-Party APIs and Libraries

**UI Framework:**
- Radix UI primitives (accordion, dialog, dropdown, toast, etc.)
- Shadcn/ui components for consistent design system
- Lucide React for icons

**Development Tools:**
- TypeScript for type checking
- ESLint for code quality
- PostCSS with Autoprefixer for CSS processing

**Email Service:**
- SendGrid integration (via `@sendgrid/mail` package)
- Used in backend service layer but can be bypassed with direct API Gateway calls

**Animation and Interaction:**
- Framer Motion for declarative animations
- React Intersection Observer for scroll-based triggers
- Embla Carousel for carousel functionality

**Form Handling:**
- React Hook Form for form state management
- Zod for schema validation
- Hookform Resolvers for integration

### Database

**Neon Serverless PostgreSQL:**
- Serverless PostgreSQL provider
- WebSocket-based connection using `@neondatabase/serverless`
- Currently configured but not actively used by landing page

### Development Environment

**Replit Integration:**
- Cartographer plugin for Replit environment
- Runtime error overlay for development
- Theme JSON plugin for Shadcn integration

**Key Architectural Decisions:**
- Minimal external dependencies for production bundle
- Tree-shaking and code splitting enabled
- Development dependencies clearly separated from production
- Plugin architecture allows environment-specific features (Replit tools only in development)