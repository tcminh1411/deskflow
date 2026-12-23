# DeskFlow Frontend

A React and TypeScript frontend for DeskFlow, an internal
IT helpdesk and ticket management system.

## Technology Stack

| Technology            | Purpose                                 |
| --------------------- | --------------------------------------- |
| React 19              | Component-based user interface          |
| TypeScript            | Static type checking                    |
| Vite                  | Development server and production build |
| Tailwind CSS v4       | Utility-first styling                   |
| shadcn/ui             | Reusable UI components                  |
| Lucide React          | Icons                                   |
| React Router          | Client-side routing                     |
| Axios                 | HTTP requests                           |
| TanStack Query        | Server state and caching                |
| React Hook Form       | Form management                         |
| Zod                   | Schema validation                       |
| Vitest                | Automated testing                       |
| React Testing Library | Component testing                       |
| Oxlint                | Code quality                            |
| Prettier              | Code formatting                         |

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git
- DeskFlow backend for API integration

### Installation

From the repository root:

```bash
cd frontend

npm ci

cp .env.example .env

npm run dev
```

The application runs at http://localhost:5174.

## Environment Configuration

Create a local .env file using .env.example.

```env
VITE_API_URL=http://localhost:8000
```

Environment variables prefixed with VITE_ are exposed
to the client application. Never store secrets in them.

## Project Structure

```text
src/
├── api/
│   ├── client.ts
│   └── types.ts
├── components/
│   └── ui/
├── features/
│   ├── auth/
│   │   └── schemas/
│   ├── dashboard/
│   │   └── pages/
│   └── tickets/
│       ├── components/
│       └── types/
├── lib/
├── pages/
│   ├── dev/
│   └── errors/
├── routes/
├── test/
├── App.tsx
├── index.css
└── main.tsx
```

## Architecture

The application follows a feature-based architecture.

- Shared UI components are stored in components/ui.
- Feature-specific components and types belong to their features.
- HTTP configuration is centralized in api/client.ts.
- Server state is managed by TanStack Query.
- Form validation is defined using Zod schemas.
- Tests are colocated with the components they cover.

## Routing

| Route           | Description                   |
| --------------- | ----------------------------- |
| /               | Redirect to dashboard         |
| /dashboard      | Dashboard placeholder         |
| /dev/components | Development component preview |
| *               | Not found page                |

## API Integration

The frontend communicates with a Laravel REST API
using Axios and Laravel Sanctum session cookies.

Current integration includes:

- Credentialed cross-origin requests
- CSRF cookie initialization
- Authentication status checks
- Shared API response types
- Configurable HTTP timeout
- Query caching and retry policies

## UI Components

The current interface foundation includes:

- Shared buttons, inputs, labels and badges
- Ticket status badges
- Ticket priority badges
- Login form validation preview
- API connectivity diagnostics

## Available Commands

| Command              | Description              |
| -------------------- | ------------------------ |
| npm run dev          | Start development server |
| npm run build        | Type-check and build     |
| npm run preview      | Preview production build |
| npm run lint         | Run Oxlint               |
| npm run format       | Format source code       |
| npm run format:check | Check formatting         |
| npm test             | Run automated tests      |
| npm run test:watch   | Run tests in watch mode  |
| npm run check        | Run all quality checks   |

## Testing

Run the complete test suite:

```bash
npm test
```

Run all quality checks:

```bash
npm run check
```

Current test coverage:

- Ticket status rendering
- Ticket priority rendering
- Required field validation
- Email format validation
- Valid form submission
- Password visibility toggle

## Development Status

Frontend infrastructure and initial reusable components
are configured.

Authentication workflows, ticket management and administrative
features are under development.
