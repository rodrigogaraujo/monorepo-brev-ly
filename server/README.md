# 🔧 Brev.ly Backend

Backend API for the Brev.ly URL shortener platform, built with Fastify, Drizzle ORM, and PostgreSQL.

## 🎨 Design Reference

UI/UX design: [Figma Community - Link Shortener](https://www.figma.com/community/file/1477335071553579816/encurtador-de-links)

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ LTS
- pnpm 9+
- PostgreSQL 16+
- Cloudflare R2 account (for CSV exports)

### Installation

```bash
pnpm install
```

### Environment Setup

Create a `.env` file based on `.env.example`:

```env
PORT=3333
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/brevly
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_ACCESS_KEY_ID=your_access_key_id
CLOUDFLARE_SECRET_ACCESS_KEY=your_secret_access_key
CLOUDFLARE_BUCKET=your_bucket_name
CLOUDFLARE_PUBLIC_URL=https://your-bucket.r2.dev
```

### Database Setup

```bash
pnpm db:migrate
pnpm db:seed
```

### Run Development Server

```bash
pnpm run dev
```

API will be available at `http://localhost:3333`

API Documentation: `http://localhost:3333/docs`

## 📁 Project Structure

```
src/
├── app/
│   └── functions/          # Business logic layer
│       ├── create-link.ts
│       ├── get-links.ts
│       ├── delete-link-by-id.ts
│       ├── get-original-url-by-short-link.ts
│       ├── increase-count-link.ts
│       └── export-links.ts
├── infra/
│   ├── db/                 # Database configuration
│   │   ├── index.ts
│   │   └── schemas/
│   │       └── links.ts
│   ├── http/               # HTTP layer
│   │   ├── server.ts
│   │   ├── error-handler.ts
│   │   └── routes/
│   │       ├── health/
│   │       └── links/
│   ├── storage/            # Cloudflare R2 integration
│   │   ├── client.ts
│   │   └── upload-file-to-storage.ts
│   └── shared/             # Shared utilities
│       └── either.ts       # Functional error handling
├── env/
│   └── index.ts            # Environment validation
└── test/
    └── factories/          # Test data factories
```

## 📊 API Endpoints

### Links Management

**Create Link**
```http
POST /links
Content-Type: application/json

{
  "originalUrl": "https://example.com",
  "shortUrl": "example"
}
```

**List Links**
```http
GET /links?page=1&pageSize=10&searchQuery=example&sortBy=createdAt&sortDirection=desc
```

**Delete Link**
```http
DELETE /links/:id
```

**Get Original URL (Redirect)**
```http
GET /:shortUrl
```

**Increment Counter**
```http
POST /links/:id/count
```

**Export to CSV**
```http
POST /links/exports?searchQuery=example
```

**Health Check**
```http
GET /health
```

Full API documentation with schemas: `http://localhost:3333/docs`

## 🗄️ Database Schema

**Links Table**

| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PRIMARY KEY |
| originalUrl | TEXT | NOT NULL |
| shortUrl | TEXT | UNIQUE, NOT NULL |
| accessCount | INTEGER | DEFAULT 0 |
| createdAt | TIMESTAMP | DEFAULT now() |

**Indexes**:
- `shortUrl` (unique) - for fast redirect lookups
- `createdAt` - for sorting

## 🛠️ Available Scripts

```bash
pnpm run dev          # Start development server with hot reload
pnpm run build        # Build for production
pnpm run start        # Start production server
pnpm run lint         # Run linter
pnpm run lint:fix     # Fix linting issues
pnpm run format       # Format code with Biome
pnpm db:migrate       # Run database migrations
pnpm db:seed          # Seed database with sample data
pnpm db:studio        # Open Drizzle Studio (database GUI)
pnpm db:generate      # Generate migration files
pnpm test             # Run tests
```

## 🏗️ Architecture Decisions

### Clean Architecture

The codebase follows Clean Architecture principles:

- **Domain Layer** (`app/functions/`): Pure business logic, framework-agnostic
- **Infrastructure Layer** (`infra/`): External concerns (DB, HTTP, storage)
- **Dependency Flow**: Infrastructure depends on domain, never the opposite

### Either Pattern

Error handling uses the Either pattern for predictable, type-safe error flows:

```typescript
type Either<L, R> = { left: L } | { right: R }

const result = await createLink({ originalUrl, shortUrl })

if (isLeft(result)) {
  throw result.left
}

const { id } = unwrapEither(result)
```

### Validation Strategy

- **Input validation**: Zod schemas in both domain functions and HTTP routes
- **Type safety**: Zod inference for TypeScript types
- **Error messages**: User-friendly validation errors

### Database Access

- **ORM**: Drizzle ORM for type-safe queries
- **Connection**: Single PostgreSQL connection pool
- **Migrations**: Version-controlled schema changes

### Storage

- **CDN**: Cloudflare R2 (S3-compatible)
- **Streaming**: CSV generation uses Node.js streams for memory efficiency
- **Upload**: Concurrent streaming and upload pipeline

## 🧪 Testing

```bash
pnpm test
```

Test structure:
- Unit tests for domain functions
- Factories for test data generation
- E2E tests for HTTP routes

## 🔐 Security

- Input validation on all endpoints
- SQL injection protection via Drizzle ORM
- Environment variable validation via Zod
- CORS configured for production

## 📦 Dependencies

### Core
- `fastify` - HTTP framework
- `drizzle-orm` - Type-safe ORM
- `postgres` - PostgreSQL driver
- `zod` - Schema validation
- `@aws-sdk/client-s3` - S3-compatible storage

### Development
- `biome` - Linter and formatter
- `tsx` - TypeScript execution
- `vitest` - Testing framework

## 🐳 Docker

### Development

```bash
docker-compose up -d
```

### Production Build

```bash
docker build -t brevly-backend .
docker run -p 3333:3333 --env-file .env brevly-backend
```

## 🔧 Troubleshooting

**Database connection fails**
- Verify DATABASE_URL in .env
- Check PostgreSQL is running: `pg_isready`
- Run migrations: `pnpm db:migrate`

**Cloudflare R2 upload fails**
- Verify R2 credentials in .env
- Check bucket permissions
- Test with: `pnpm db:seed` (includes export test)

**Port 3333 already in use**
- Change PORT in .env
- Kill existing process: `lsof -ti:3333 | xargs kill`

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 3333 |
| NODE_ENV | Environment | development/production |
| DATABASE_URL | PostgreSQL connection string | postgresql://user:pass@localhost:5432/db |
| CLOUDFLARE_ACCOUNT_ID | R2 account ID | abc123 |
| CLOUDFLARE_ACCESS_KEY_ID | R2 access key | xyz789 |
| CLOUDFLARE_SECRET_ACCESS_KEY | R2 secret key | secret123 |
| CLOUDFLARE_BUCKET | R2 bucket name | brevly-exports |
| CLOUDFLARE_PUBLIC_URL | Public R2 URL | https://bucket.r2.dev |

## ✅ Features Implemented

- [x] Create short links with custom identifiers
- [x] Validate URL format and short ID format
- [x] Prevent duplicate short URLs
- [x] Delete links by ID
- [x] Get original URL by short ID (with redirect)
- [x] List all links with pagination, sorting, and search
- [x] Increment access counter
- [x] Export links to CSV with streaming
- [x] Upload CSV to CDN (Cloudflare R2)
- [x] Generate unique filenames for exports
- [x] API documentation with Swagger/Scalar UI
- [x] Health check endpoint
- [x] Error handling with custom error classes
- [x] Unit tests for domain functions

## 📚 Additional Resources

- [Fastify Documentation](https://fastify.dev/)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Cloudflare R2 Documentation](https://developers.cloudflare.com/r2/)
- [Zod Documentation](https://zod.dev/)

---

**Backend maintained as part of Brev.ly platform**
