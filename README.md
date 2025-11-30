# 🔗 Brev.ly - URL Shortener Platform

A modern, full-stack URL shortener built with React 19, Fastify, and PostgreSQL. Create short links, track analytics, and export reports.

## 🎨 Design

UI/UX design available on Figma:  
**[Figma Community - Link Shortener](https://www.figma.com/community/file/1477335071553579816/encurtador-de-links)**

## ✨ Features

- **Create Short Links**: Transform long URLs into short, shareable links with custom identifiers
- **Automatic Redirection**: Instant redirect from short URL to original destination
- **Access Analytics**: Track how many times each link has been accessed
- **Dashboard Management**: View, copy, and delete your links
- **CSV Export**: Export your links data to CSV for external analysis
- **Real-time Updates**: Automatic cache invalidation and UI updates

## 🏗️ Architecture

This is a monorepo containing two main modules:

### `/web` - Frontend Application
- **React 19** with TypeScript and Vite
- **TailwindCSS** for styling
- **TanStack React Query** for server state management
- **React Hook Form** with Zod validation
- **Axios** for HTTP requests
- **Sonner** for toast notifications

### `/server` - Backend API
- **Node.js** with Fastify framework
- **Drizzle ORM** with PostgreSQL
- **Zod** for schema validation
- **Swagger/Scalar UI** for API documentation
- **Cloudflare R2** for CSV storage
- **Docker** & **Docker Compose** for containerization

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+ LTS
- **pnpm** 9+
- **Docker** & **Docker Compose** (optional, for containerized setup)
- **PostgreSQL** 16+ (if running locally without Docker)

### Option 1: Run with Docker Compose

```bash
docker-compose up -d
```

This will start:
- PostgreSQL database (port 5432)
- Backend API (port 3333)
- Frontend app (port 80)

Access the application at **http://localhost**

### Option 2: Run Locally

#### 1. Clone and Install

```bash
git clone <repository-url>
cd monorepo-brev-ly
```

#### 2. Setup Backend

```bash
cd server
pnpm install
cp .env.example .env
```

Edit `.env` with your database credentials and Cloudflare R2 settings.

```bash
pnpm db:migrate
pnpm db:seed
pnpm run dev
```

Backend will run at **http://localhost:3333**

API Documentation: **http://localhost:3333/docs**

#### 3. Setup Frontend

```bash
cd ../web
pnpm install
cp .env.example .env
```

Edit `.env`:
```env
VITE_API_BASE_URL=http://localhost:3333
VITE_APP_URL=http://localhost:5173
```

```bash
pnpm run dev
```

Frontend will run at **http://localhost:5173**

## 📖 Documentation

- [Backend Documentation](./server/README.md)
- [Frontend Documentation](./web/README.md)
- [Contributing Guidelines](./CONTRIBUTING.md)

## 🛠️ Development

### Available Scripts

#### Backend (`/server`)
```bash
pnpm run dev          # Start dev server with hot reload
pnpm run build        # Build for production
pnpm run start        # Start production server
pnpm run lint         # Check code quality
pnpm run lint:fix     # Fix linting issues
pnpm db:migrate       # Run database migrations
pnpm db:seed          # Seed database with sample data
pnpm db:studio        # Open Drizzle Studio
pnpm test             # Run tests
```

#### Frontend (`/web`)
```bash
pnpm run dev          # Start dev server
pnpm run build        # Build for production
pnpm run preview      # Preview production build
pnpm run lint         # Check code quality
pnpm run lint:fix     # Fix linting issues
```

## 🗄️ Database

The application uses PostgreSQL with the following schema:

**Links Table**:
- `id` (UUID, primary key)
- `originalUrl` (TEXT, not null)
- `shortUrl` (TEXT, unique, not null)
- `accessCount` (INTEGER, default 0)
- `createdAt` (TIMESTAMP, default now)

Indexes:
- `shortUrl` (unique, for fast redirect lookups)
- `createdAt` (for sorting)

## 📊 API Endpoints

- `POST /links` - Create a new short link
- `GET /links` - List all links (with pagination & search)
- `DELETE /links/:id` - Delete a link
- `GET /:shortUrl` - Redirect to original URL
- `POST /links/:id/count` - Increment access counter
- `POST /links/exports` - Export links to CSV
- `GET /health` - Health check

Full API documentation: **http://localhost:3333/docs**

## 🔐 Environment Variables

### Backend (`/server/.env`)
```env
PORT=3333
NODE_ENV=development
DATABASE_URL=postgresql://user:password@localhost:5432/brevly
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_ACCESS_KEY_ID=your_access_key
CLOUDFLARE_SECRET_ACCESS_KEY=your_secret_key
CLOUDFLARE_BUCKET=your_bucket_name
CLOUDFLARE_PUBLIC_URL=https://your-bucket.r2.dev
```

### Frontend (`/web/.env`)
```env
VITE_API_BASE_URL=http://localhost:3333
VITE_APP_URL=http://localhost:5173
```

## 🧪 Testing

```bash
cd server
pnpm test
```

## 🏭 Production Build

### Docker Production Build

```bash
docker-compose -f docker-compose.yml build
docker-compose up -d
```

### Manual Production Build

#### Backend
```bash
cd server
pnpm run build
pnpm run start
```

#### Frontend
```bash
cd web
pnpm run build
```

Serve the `dist/` folder with Nginx or any static file server.

## 📝 Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 19 + Vite |
| UI Library | TailwindCSS |
| State Management | TanStack React Query |
| Form Validation | React Hook Form + Zod |
| Backend Framework | Fastify 4 |
| ORM | Drizzle ORM |
| Database | PostgreSQL 16 |
| Validation | Zod |
| Storage | Cloudflare R2 (S3-compatible) |
| API Docs | Swagger + Scalar UI |
| Containerization | Docker + Docker Compose |
| Linting | Biome.js |
| Package Manager | pnpm |

## 🤝 Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📄 License

This project is part of the Rocketseat Pos Tech 360 program challenge.

---

**Developed with ❤️ by Rodrigo Gomes Araújo**
