# 🎨 Brev.ly Frontend

Modern React 19 frontend for the Brev.ly URL shortener platform, built with Vite, TailwindCSS, and TanStack React Query.

## 🎨 Design Reference

UI/UX design: [Figma Community - Link Shortener](https://www.figma.com/community/file/1477335071553579816/encurtador-de-links)

## 🚀 Quick Start

### Prerequisites

- Node.js 20+ LTS
- pnpm 9+
- Backend API running (see `../server/README.md`)

### Installation

```bash
pnpm install
```

### Environment Setup

Create a `.env` file based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:3333
VITE_APP_URL=http://localhost:5173
```

### Run Development Server

```bash
pnpm run dev
```

Application will be available at `http://localhost:5173`

### Build for Production

```bash
pnpm run build
pnpm run preview
```

## 📁 Project Structure

```
src/
├── api/                    # API integration layer
│   └── links/
│       ├── create-link.ts
│       ├── get-links.ts
│       ├── delete-link.ts
│       ├── get-original-link.ts
│       ├── increase-count-link.ts
│       └── export-csv.ts
├── components/             # React components
│   ├── ui/                 # Atomic UI components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── icon-button.tsx
│   ├── create-link-form.tsx
│   ├── link-card.tsx
│   └── header.tsx
├── pages/                  # Route pages
│   ├── app/
│   │   ├── home/
│   │   └── redirect/
│   └── 404.tsx
├── routes/                 # React Router configuration
│   └── index.tsx
├── lib/                    # Utilities and configurations
│   ├── axios.ts
│   ├── react-query.ts
│   └── utils.ts
├── types/                  # TypeScript types
│   └── link.ts
├── env/                    # Environment validation
│   └── index.ts
├── app.tsx                 # Root component
└── main.tsx                # Application entry point
```

## ✨ Features

### Core Functionality
- [x] Create short links with custom identifiers
- [x] Real-time validation (URL format, short ID format)
- [x] Duplicate short URL prevention
- [x] Delete links
- [x] Automatic redirection from short URLs
- [x] List all links with real-time updates
- [x] Access counter tracking
- [x] Export links to CSV

### UX Enhancements
- [x] Loading states (spinners, disabled buttons)
- [x] Empty states (no links created yet)
- [x] Success/error toast notifications
- [x] Copy to clipboard functionality
- [x] Delete confirmation dialogs
- [x] Responsive design (mobile + desktop)
- [x] Keyboard accessibility
- [x] Form validation with error messages

## 🛠️ Available Scripts

```bash
pnpm run dev          # Start development server
pnpm run build        # Build for production
pnpm run preview      # Preview production build
pnpm run lint         # Run linter
pnpm run lint:fix     # Fix linting issues
pnpm run format       # Format code
```

## 🎨 Component Architecture

### Atomic Design

Components follow atomic design principles:

**Atoms** (`components/ui/`):
- `Button` - Reusable button with variants (default, secondary, outline, ghost) and sizes
- `Input` - Form input with error states and forwardRef support
- `Label` - Form label with required indicator
- `IconButton` - Icon-only button for actions

**Molecules**:
- `CreateLinkForm` - Form for creating short links
- `LinkCard` - Card displaying link info with actions

**Organisms**:
- `Header` - Application header with logo

**Pages**:
- `Home` - Dashboard with form and link list
- `Redirect` - Handles short URL redirection
- `404` - Not found page

### State Management

**Server State** (TanStack React Query):
- Links list cache
- Automatic refetching on window focus
- Optimistic updates
- Cache invalidation after mutations

**Form State** (React Hook Form):
- Client-side validation with Zod
- Real-time error messages
- Auto-reset on success

**UI State** (React useState):
- Loading states
- Modal visibility
- Toast notifications

## 🎯 Key Technologies

### Styling
- **TailwindCSS** - Utility-first CSS framework
- **clsx** - Conditional class names
- **tailwind-merge** - Merge Tailwind classes safely

### Data Fetching
- **TanStack React Query v5** - Server state management
- **Axios** - HTTP client with interceptors

### Form Handling
- **React Hook Form** - Performant form library
- **Zod** - Schema validation

### UI Components
- **Phosphor React** - Icon library
- **Sonner** - Toast notifications

### Routing
- **React Router v7** - Client-side routing

## 📝 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_BASE_URL | Backend API URL | http://localhost:3333 |
| VITE_APP_URL | Frontend URL | http://localhost:5173 |

## 🧪 Form Validation Rules

**Original URL**:
- Must be valid URL format
- Minimum 10 characters
- Maximum 2048 characters

**Short URL Identifier**:
- Minimum 1 character
- Maximum 50 characters
- Only alphanumeric, hyphens, and underscores
- Pattern: `/^[a-zA-Z0-9_-]+$/`

## 🎨 Styling Guidelines

### Tailwind Configuration

Custom colors:
- `blue-base`: Primary blue (#0066FF)
- `gray-*`: Grayscale palette

Custom spacing:
- `4.5`: 18px (1.125rem)

Custom utilities:
- Scrollbar styling
- Custom scrollbar thumb color

### Component Variants

**Button Sizes**:
- `sm`: Small (h-8)
- `md`: Medium (h-10, default)
- `lg`: Large (h-12)

**Button Variants**:
- `default`: Primary blue
- `secondary`: Gray background
- `outline`: Transparent with border
- `ghost`: Transparent, no border

## 🔧 Troubleshooting

**API connection fails**
- Verify VITE_API_BASE_URL in .env
- Check backend is running: `curl http://localhost:3333/health`
- Clear browser cache and reload

**Build fails**
- Clear node_modules: `rm -rf node_modules && pnpm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Verify all environment variables are set

**Styles not applying**
- Restart dev server
- Clear Tailwind cache
- Check tailwind.config.js configuration

## 🐳 Docker

### Development

See root `docker-compose.yml`

### Production Build

```bash
docker build -f Dockerfile -t brevly-frontend .
docker run -p 80:80 brevly-frontend
```

The Dockerfile uses a multi-stage build:
1. Build stage: Compile React app with Vite
2. Production stage: Serve static files with Nginx

## 📱 Responsive Design

The application is fully responsive:

- **Mobile** (<768px): Single column layout
- **Tablet** (768px-1024px): Optimized spacing
- **Desktop** (>1024px): Multi-column layout

Key responsive components:
- Form width adapts to screen size
- Link cards stack on mobile
- Header adjusts logo size
- Buttons adapt to touch targets

## ♿ Accessibility

- Semantic HTML elements
- ARIA labels for icon buttons
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- High contrast ratios

## 📊 Performance Optimizations

- Code splitting by route
- Lazy loading for heavy components
- React Query caching strategy
- Optimized bundle size
- Image optimization (if applicable)
- Debounced search inputs

## 🔒 Security

- Environment variables validated with Zod
- XSS protection via React
- CORS handled by backend
- No sensitive data in localStorage
- Secure clipboard API usage

## 📚 Additional Resources

- [React 19 Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [TailwindCSS Documentation](https://tailwindcss.com/)
- [TanStack Query Documentation](https://tanstack.com/query)
- [React Hook Form Documentation](https://react-hook-form.com/)

---

**Frontend maintained as part of Brev.ly platform**
