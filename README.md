# PokeApp - Pokemon Search Application

A React application for searching and exploring Pokemon using the PokeAPI. Built with Class Components and TypeScript.

## 🎯 Features

- **Search Pokemon** - Find Pokemon by name with partial matching
- **Persistent Search** - Search terms are saved in localStorage
- **Loading States** - Visual feedback during API requests
- **Error Handling** - Graceful error recovery with Error Boundary
- **Responsive Design** - Works on desktop and mobile devices

## 🛠️ Tech Stack

- **React** (Class Components)
- **TypeScript**
- **Vite** - Build tool
- **PokeAPI** - RESTful API
- **SCSS** - Styling
- **ESLint + Prettier** - Code quality
- **Husky** - Git hooks

## 📦 Installation

```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd class-components

# Install dependencies
npm install

# Start development server
npm run dev
```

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
