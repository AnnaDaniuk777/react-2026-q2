# PokeApp - Pokemon Search Application

A React application for searching and exploring Pokemon using the [PokeAPI](https://pokeapi.co/). Built with Functional Components, React Hooks, React Router, and Redux Toolkit with RTK Query.

## 🎯 Features

### Core Features

- **Search Pokemon** - Find Pokemon by name with partial matching
- **Pagination** - Navigate through pages of search results with URL synchronization
- **Master-Detail View** - Split view showing Pokemon list and details side by side
- **Lazy Loading** - Each card fetches its own details independently and is cached individually
- **Persistent Search** - Search terms are saved in localStorage
- **URL Synchronization** - Current page and selected Pokemon are reflected in URL
- **Selection & CSV Export** - Select multiple Pokemon and download as CSV
- **Light / Dark Theme** - Toggle between themes (persisted in localStorage)
- **About Page** - Information about the application and its author
- **404 Page** - Clear error page for unknown routes

### Data Layer (RTK Query)

- **Automatic caching** - Repeated queries with the same argument reuse cached data
- **Configurable cache TTL** - Set via `VITE_CACHE_TTL_SECONDS` environment variable (default 60s)
- **Tag-based invalidation** - Endpoints expose `PokemonList` / `PokemonDetail` tags
- **Manual refresh** - Refresh buttons in the list and detail views invalidate cache and refetch
- **Loading states** - `isFetching` from generated hooks drives spinners and skeletons
- **Error handling** - Network and HTTP errors mapped to readable messages

### UI/UX

- **Responsive Design** - Fluid layout from mobile (320px) to desktop (1400px+) via `clamp()` sizing
- **Accessible focus styles** - `:focus-visible` for keyboard navigation
- **Reduced motion** - Respects `prefers-reduced-motion`
- **Error Boundary** - Graceful recovery from rendering errors
- **Smooth animations** - Fade-in, slide-in, and shimmer placeholders

## 🛠️ Tech Stack

- **React 19** (Functional Components with Hooks)
- **React Router v7** - Navigation and URL management
- **Redux Toolkit + RTK Query** - State management and data fetching with caching
- **TypeScript** - Type safety
- **Vite** - Build tool
- **PokeAPI** - RESTful API
- **SCSS Modules** - Component-scoped styling
- **ESLint + Prettier** - Code quality
- **Husky** - Git hooks
- **Vitest + Testing Library** - Unit testing

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd react-2026-q2

# Install dependencies
npm install

# Start development server
npm run dev
```

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
VITE_CACHE_TTL_SECONDS=60
```

| Variable                 | Default | Purpose                                                       |
| ------------------------ | ------- | ------------------------------------------------------------- |
| `VITE_CACHE_TTL_SECONDS` | `60`    | How long RTK Query keeps unused cache entries before eviction |

## 🧪 Testing

```bash
# Run all tests in watch mode
npm test

# Run tests once (without watch)
npm run test:run

# Run tests with coverage report
npm run test:coverage

# Run a specific test file
npm test -- src/components/search/Search.test.tsx
```

## 🏗️ Project Structure

```text
src/
├── components/
│   ├── about/           # About page
│   ├── card/            # Pokemon card + LazyCard wrapper
│   ├── card-list/       # Grid of Pokemon cards
│   ├── detail-view/     # Pokemon details panel
│   ├── empty-details/   # Empty state for details panel
│   ├── error-boundary/  # Error boundary component
│   ├── flyout/          # Selection counter + CSV download
│   ├── footer/          # Footer component
│   ├── header/          # Header with navigation
│   ├── left-panel/      # Left panel with search results
│   ├── loading-spinner/ # Loading indicator
│   ├── navigation/      # Navigation links + theme toggle
│   ├── not-found/       # 404 page
│   ├── pagination/      # Pagination controls
│   ├── results/         # Search results container
│   ├── right-panel/     # Right panel with details
│   ├── search/          # Search input + refresh button
│   └── theme-provider/  # Theme context provider
├── contexts/
│   └── ThemeContext.tsx       # Theme context definition
├── hooks/
│   ├── useLocalStorage.ts     # Custom hook for localStorage
│   ├── usePagination.ts       # Custom hook for pagination logic
│   └── useTheme.ts            # Custom hook for theme access
├── store/
│   ├── index.ts               # Redux store configuration
│   ├── hooks.ts               # Typed Redux hooks
│   ├── pokemonApi.ts          # RTK Query endpoints
│   ├── pokemonSlice.ts        # UI state (search term, selected items)
│   └── types.ts               # Store type definitions
├── test/
│   ├── setup.ts               # Test configuration and mocks
│   └── renderWithStore.tsx    # Test helper for store-wrapped renders
├── types/
│   └── index.ts               # TypeScript type definitions
├── App.tsx
├── App.module.scss
├── declarations.d.ts
└── main.tsx
```
