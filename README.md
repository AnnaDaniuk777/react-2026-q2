# PokeApp - Pokemon Search Application

A React application for searching and exploring Pokemon using the PokeAPI. Built with Functional Components, React Hooks, and React Router.

## 🎯 Features

### Core Features

- **Search Pokemon** - Find Pokemon by name with partial matching
- **Pagination** - Navigate through pages of search results with URL synchronization
- **Master-Detail View** - Split view showing Pokemon list and details side by side
- **Persistent Search** - Search terms are saved in localStorage
- **URL Synchronization** - Current page and selected Pokemon are reflected in URL
- **About Page** - Information about the application and its author
- **404 Page** - Clear error page for unknown routes

### UI/UX

- **Loading States** - Visual feedback during API requests
- **Error Handling** - Graceful error recovery with Error Boundary
- **Responsive Design** - Works on desktop and mobile devices
- **Smooth Animations** - Fade-in and slide-in effects

## 🛠️ Tech Stack

- **React 18** (Functional Components with Hooks)
- **React Router v6** - Navigation and URL management
- **TypeScript** - Type safety
- **Vite** - Build tool
- **PokeAPI** - RESTful API
- **SCSS Modules** - Component-scoped styling
- **ESLint + Prettier** - Code quality
- **Husky** - Git hooks
- **Vitest** - Unit testing

## 📦 Installation

````bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd react-2026-q2

# Install dependencies
npm install

# Start development server
npm run dev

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

# Run tests with UI
npm run test:ui
````

## 🏗️ Project Structure

```text
src/
├── components/
│   ├── about/           # About page
│   ├── card/            # Pokemon card component
│   ├── card-list/       # Grid of Pokemon cards
│   ├── detail-view/     # Pokemon details panel
│   ├── empty-details/   # Empty state for details panel
│   ├── error-boundary/  # Error boundary component
│   ├── footer/          # Footer component
│   ├── header/          # Header with navigation
│   ├── left-panel/      # Left panel with search results
│   ├── loading-spinner/ # Loading indicator
│   ├── navigation/      # Navigation links
│   ├── not-found/       # 404 page
│   ├── pagination/      # Pagination controls
│   ├── results/         # Search results container
│   ├── right-panel/     # Right panel with details
│   └── search/          # Search input component
├── hooks/
│   ├── useLocalStorage.ts    # Custom hook for localStorage
│   └── usePagination.ts      # Custom hook for pagination logic
├── services/
│   └── api.ts           # API service for PokeAPI
├── test/
│   ├── setup.ts                  # Test configuration and mocks
│   └── fileMock.ts               # Mock for static files
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx
├── App.module.scss
└── main.tsx
```
