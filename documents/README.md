# PoSia Website

**AI-powered business intelligence assistant**  
*Excel + Bloomberg + WhatsApp, sin estrés visual*

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | CSS Modules + vanilla CSS tokens (NO Tailwind) |
| Server State | TanStack Query |
| Validation | Zod |
| Database | Supabase |
| Deploy | Vercel |

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  app/            # @app — routes, layouts, providers (Next.js App Router)
  ui/             # @ui — components, screens, styles
  usecase/        # @usecase — commands/queries + ports
  domain/         # @domain — entities, value objects, policies
  data/           # @data — adapters (db, http, cache)
  infra/          # @infra — logger, config, observability
  shared/         # @shared — generic utilities, types
```

## Path Aliases

Use these aliases in imports:

- `@app/*` → `src/app/*`
- `@ui/*` → `src/ui/*`
- `@usecase/*` → `src/usecase/*`
- `@domain/*` → `src/domain/*`
- `@data/*` → `src/data/*`
- `@infra/*` → `src/infra/*`
- `@shared/*` → `src/shared/*`

## Design System

The PoSia design system is located at `src/ui/styles/posia.design-system.css` and includes:

- **Color tokens** — Brand colors, semantic states, surfaces
- **Typography tokens** — Fonts, scale, line heights
- **Spacing tokens** — 4px grid system
- **Motion tokens** — Durations, easing, transitions
- **Layer tokens** — Z-index scale
- **Glass tokens** — Glassmorphism effects

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture documentation.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
