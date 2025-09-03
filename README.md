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

### 🎯 **Project-wide Commands (like nx)**

#### **Fix Everything Automatically:**

```bash
pnpm fix:all          # Fixes lint + formatting across entire project
```

#### **Check Everything:**

```bash
pnpm check:all         # Checks lint + formatting + types + tests
```

#### **Lint Operations:**

```bash
pnpm lint             # Check lint across all packages
pnpm lint:fix         # Fix lint issues across all packages
pnpm lint:check       # Check lint (fails on warnings)
```

#### **Format Operations:**

```bash
pnpm format           # Format code with Prettier
pnpm format:check     # Check code formatting
```

#### **Utility Commands:**

```bash
pnpm reset            # Clean and reinstall everything
pnpm clean            # Clean all build artifacts
pnpm typecheck        # Type check all TypeScript code
```

### 📱 **App-specific Commands**

#### **Web App:**

```bash
pnpm web:dev          # Start web app development server
pnpm web:build        # Build web app for production
pnpm web:test         # Run web app tests
```

#### **Core Package:**

```bash
pnpm core:dev         # Watch mode for core package
pnpm core:build       # Build core package
pnpm core:test        # Run core package tests
```

### 🔧 **Root Level Scripts**

#### **Build & Test:**

```bash
pnpm build            # Build all packages and apps
pnpm test             # Run tests across all packages
pnpm dev              # Start web app in development mode
```

#### **Code Quality:**

```bash
pnpm lint             # Lint all code
pnpm lint:fix         # Fix linting issues
pnpm typecheck        # Type check all TypeScript code
```

## 🧪 Testing

This project uses:

- **Vitest** for unit testing
- **React Testing Library** for component testing
- **Testing patterns** from Atlas AI library (see `/docs/testing-patterns.md`)

### **Test Commands:**

```bash
pnpm test             # Run all tests
pnpm test:coverage    # Run tests with coverage (per package)
pnpm test:ui          # Run tests with UI (per package)
```

## 📋 Code Quality

- **ESLint** for code linting
- **Prettier** for code formatting
- **TypeScript** for type safety
- **Conventional Commits** for commit messages

### **Quality Commands:**

```bash
pnpm lint             # Check code quality
pnpm lint:fix         # Auto-fix linting issues
pnpm format           # Format code
pnpm check:all        # Run all quality checks
```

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

## 🚀 Quick Start Examples

### **Daily Development:**

```bash
# Start development
pnpm web:dev

# In another terminal, check everything
pnpm check:all

# Fix any issues automatically
pnpm fix:all
```

### **Before Committing:**

```bash
# Ensure everything is clean
pnpm check:all

# If issues found, fix them
pnpm fix:all

# Run tests to be sure
pnpm test
```

### **Adding New Features:**

```bash
# Create feature branch
git checkout -b feat/new-feature

# Develop with hot reload
pnpm web:dev

# Test your changes
pnpm test

# Check code quality
pnpm check:all
```

---

_Note: This is the professional main branch. The original POC is preserved in the `poc-rett-ferdig` branch._
