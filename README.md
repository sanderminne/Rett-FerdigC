# Rett-Ferdig

Professional repository for Rett-Ferdig project.

## 🏗️ Architecture

This repository follows professional standards with a monorepo structure:

```
rett-ferdig/
├── apps/
│   ├── web/          # React + Vite frontend application
│   └── api/           # Backend API (placeholder)
├── packages/
│   ├── core/          # Shared domain logic and types
│   └── eslint-config/  # Shared ESLint configuration
└── docs/              # Documentation
```

## 🚀 Development

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Getting Started

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Start development server:**
   ```bash
   pnpm dev
   ```

3. **Run tests:**
   ```bash
   pnpm test
   ```

4. **Lint code:**
   ```bash
   pnpm lint
   ```

## 📦 Available Scripts

### Root Level
- `pnpm dev` - Start web app in development mode
- `pnpm build` - Build all packages and apps
- `pnpm test` - Run tests across all packages
- `pnpm lint` - Lint all code
- `pnpm lint:fix` - Fix linting issues
- `pnpm typecheck` - Type check all TypeScript code
- `pnpm format` - Format code with Prettier

### Web App (`apps/web`)
- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm test` - Run tests
- `pnpm test:coverage` - Run tests with coverage

### Core Package (`packages/core`)
- `pnpm build` - Build the package
- `pnpm dev` - Build in watch mode
- `pnpm test` - Run tests

## 🧪 Testing

This project uses:
- **Vitest** for unit testing
- **React Testing Library** for component testing
- **Testing patterns** from Atlas AI library (see `/docs/testing-patterns.md`)

## 📋 Code Quality

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Conventional Commits** for commit messages

## 🔧 Tech Stack

### Frontend
- React 18
- Vite
- TypeScript
- Vitest + React Testing Library

### Backend (placeholder)
- Node.js
- TypeScript
- Fastify (planned)

### Build Tools
- pnpm (package manager)
- tsup (for packages)
- ESLint + Prettier

## 📚 Documentation

- [Testing Patterns](./docs/testing-patterns.md) - Best practices for testing
- [Contributing Guidelines](./CONTRIBUTING.md) - How to contribute
- [Code of Conduct](./CODE_OF_CONDUCT.md) - Community guidelines

## 🔄 Branch Strategy

- `main` - Production-ready code
- `feat/*` - Feature branches
- `fix/*` - Bug fix branches
- `poc-rett-ferdig` - Original POC (preserved)

---

*Note: This is the professional main branch. The original POC is preserved in the `poc-rett-ferdig` branch.*
