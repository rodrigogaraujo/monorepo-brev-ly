# Contributing to Brev.ly

Thank you for your interest in contributing to Brev.ly! This document provides guidelines and best practices for contributing to the project.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)
- [Testing](#testing)

## 📜 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other contributors

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ LTS
- pnpm 9+
- PostgreSQL 16+
- Git

### Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/rodrigogaraujo/monorepo-brev-ly
cd monorepo-brev-ly
```

3. Add upstream remote:
```bash
git remote add upstream https://github.com/rodrigogaraujo/monorepo-brev-ly.git
```

4. Install dependencies:
```bash
cd server && pnpm install
cd ../web && pnpm install
```

5. Create environment files:
```bash
cp server/.env.example server/.env
cp web/.env.example web/.env
```

6. Setup database:
```bash
cd server
pnpm db:migrate
pnpm db:seed
```

## 🔄 Development Workflow

### Branch Naming

Use descriptive branch names with the following prefixes:

- `feat/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation changes
- `refactor/` - Code refactoring
- `test/` - Adding or updating tests
- `chore/` - Maintenance tasks

Examples:
```
feat/add-link-analytics
fix/redirect-404-error
docs/update-api-docs
refactor/improve-error-handling
test/add-integration-tests
chore/update-dependencies
```

### Workflow Steps

1. Create a new branch from `main`:
```bash
git checkout main
git pull upstream main
git checkout -b feat/your-feature-name
```

2. Make your changes
3. Run linting and tests:
```bash
cd server && pnpm run lint && pnpm test
cd ../web && pnpm run lint
```

4. Commit your changes (see [Commit Guidelines](#commit-guidelines))
5. Push to your fork:
```bash
git push origin feat/your-feature-name
```

6. Open a Pull Request

## 📝 Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring without changing functionality
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks, dependencies updates
- `ci`: CI/CD changes
- `revert`: Reverting a previous commit

### Scopes

**Backend** (`server/`):
- `api` - API routes
- `db` - Database/ORM changes
- `storage` - File storage
- `validation` - Schema validation
- `functions` - Business logic

**Frontend** (`web/`):
- `ui` - UI components
- `api` - API integration
- `pages` - Page components
- `routing` - Routing configuration
- `forms` - Form handling

**General**:
- `deps` - Dependencies
- `config` - Configuration files
- `docker` - Docker setup

### Examples

**Good commits**:

```
feat(api): add endpoint for link analytics

Implement GET /links/:id/analytics to retrieve detailed access statistics including timestamps and user agents.

Closes #123
```

```
fix(ui): prevent form submission with invalid URL

Add client-side validation to check URL format before allowing form submission. Display error message when URL is invalid.
```

```
docs(readme): update installation instructions

Add troubleshooting section and clarify database setup steps.
```

```
refactor(functions): use Either pattern for error handling

Replace throw statements with Either pattern for more predictable error handling in domain functions.
```

**Bad commits**:

```
update stuff
```

```
fix bug
```

```
WIP
```

### Commit Message Rules

- Use imperative mood ("add" not "added" or "adds")
- Don't capitalize first letter of subject
- No period at the end of subject
- Subject line max 72 characters
- Separate subject from body with blank line
- Wrap body at 72 characters
- Use body to explain what and why, not how
- Reference issues in footer

## 🔍 Pull Request Process

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] All tests pass
- [ ] Linter passes with no errors
- [ ] Documentation updated (if applicable)
- [ ] Self-review of code
- [ ] Descriptive PR title following commit conventions

### PR Title Format

Same as commit messages:

```
feat(ui): add dark mode toggle
fix(api): resolve CORS issue on production
docs: improve quickstart guide
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How to test these changes

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Tests pass
- [ ] Linter passes
- [ ] Documentation updated
- [ ] Self-reviewed code
```

### Review Process

1. At least one maintainer must approve
2. All CI checks must pass
3. No unresolved comments
4. Branch must be up to date with main

## 🎨 Code Style

### General Rules

- Write clean, readable code
- Follow DRY (Don't Repeat Yourself)
- Follow KISS (Keep It Simple, Stupid)
- Use meaningful variable names
- Keep functions small and focused
- Avoid deep nesting
- No commented-out code

### TypeScript

- Use TypeScript strict mode
- Define types explicitly (avoid `any`)
- Use interfaces for object shapes
- Use type aliases for unions/intersections
- Prefer `const` over `let`
- Use optional chaining (`?.`) and nullish coalescing (`??`)

### React

- Use functional components
- Use hooks for state management
- One component per file
- Extract reusable logic into custom hooks
- Memoize expensive computations
- Use semantic HTML

### Naming Conventions

**Files**:
- React components: `PascalCase.tsx` (e.g., `CreateLinkForm.tsx`)
- Utilities/functions: `kebab-case.ts` (e.g., `format-date.ts`)
- Hooks: `use-*` prefix (e.g., `useGetLinks`)

**Variables/Functions**:
- camelCase for variables and functions
- PascalCase for components and types
- UPPER_SNAKE_CASE for constants

### Code Formatting

We use **Biome.js** for linting and formatting.

Run before committing:
```bash
pnpm run lint:fix
pnpm run format
```

Configuration in `biome.json`:
- Single quotes
- Semicolons as needed
- 2 spaces indentation
- 80 character line width

## 🧪 Testing

### Writing Tests

**Backend** (`server/`):
- Unit tests for domain functions
- Integration tests for API routes
- Use factories for test data
- Mock external dependencies

**Frontend** (`web/`):
- Component tests (coming soon)
- Integration tests (coming soon)

### Running Tests

```bash
cd server
pnpm test
```

### Test Guidelines

- Write tests before fixing bugs
- Aim for meaningful test coverage
- Use descriptive test names
- Follow Arrange-Act-Assert pattern
- Mock external dependencies
- Keep tests isolated and independent

## 📚 Documentation

- Update README.md when adding features
- Add JSDoc comments for complex functions
- Update API documentation for new endpoints
- Include examples in documentation
- Keep CHANGELOG.md updated

## 🐛 Reporting Bugs

### Before Reporting

- Search existing issues
- Check if bug exists in latest version
- Verify it's reproducible

### Bug Report Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Actual Behavior**
What actually happens

**Screenshots**
If applicable

**Environment**
- OS: [e.g., macOS 14.0]
- Browser: [e.g., Chrome 120]
- Node version: [e.g., 20.10.0]
- Version: [e.g., 1.0.0]
```

## 💡 Feature Requests

### Feature Request Template

```markdown
**Problem**
Description of the problem

**Proposed Solution**
How you think it should be solved

**Alternatives Considered**
Other solutions you've considered

**Additional Context**
Any other context or screenshots
```

## 📞 Getting Help

- Open an issue for bugs or feature requests
- Tag maintainers for urgent issues
- Be patient and respectful

## ✅ Checklist Before Submitting

- [ ] Code follows style guidelines
- [ ] Self-reviewed code
- [ ] Added/updated tests
- [ ] Tests pass
- [ ] Linter passes
- [ ] Documentation updated
- [ ] Commit messages follow conventions
- [ ] PR title follows conventions
- [ ] Branch is up to date with main

## 🎉 Thank You!

Your contributions make Brev.ly better for everyone. We appreciate your time and effort!

---

**Questions?** Open an issue or reach out to maintainers.

