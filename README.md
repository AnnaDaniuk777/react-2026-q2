# PokeApp — Next.js SSR (App Router)

A Pokemon search & explore application built with **Next.js App Router**, server
components, server actions and **next-intl** internationalization. It consumes
the [PokeAPI](https://pokeapi.co/). This is the migration of the previous
Vite + React Router + RTK Query application to Next.js with server-side
rendering.

## 🎯 Features

- **Search results rendered on the server (SSR)** — the list and the details
  panel shell are server components; the initial load (with page / query params)
  is rendered on the server.
- **Server actions** — the search form submits through a Next.js server action;
  selecting an item triggers server-side data fetching for the details panel.
- **Internationalization (next-intl)** — English & Russian, with a client-side
  language switcher and `[locale]` file-based routing.
- **Localized navigation** — all links use the `createNavigation` helpers from
  next-intl so the active locale is preserved.
- **Shared layout** — header / footer / providers wrap every page.
- **Statically generated About page (SSG)** — a server-only component with no
  client logic or runtime data fetching.
- **Server-side CSV export** — selected Pokemon are compiled into a CSV by a
  route handler and streamed back as a file download (no client DOM hacks).
- **`next/image`** for all images, with remote patterns configured for PokeAPI
  sprites.
- **404 page** — localized not-found for unknown routes.
- **Light / Dark theme** — hand-rolled via React Context + localStorage.

## 🛠️ Tech Stack

- **Next.js 15** (App Router, React Server Components, Server Actions)
- **React 19**
- **next-intl** — internationalization & locale-aware navigation
- **Redux Toolkit** — client-side selection state for the CSV export
- **TypeScript** — type safety
- **SCSS Modules** — component-scoped styling
- **ESLint + Prettier + Husky** — code quality

## 📦 Installation

```bash
npm install
npm run dev      # http://localhost:3000  ->  redirects to /en
```

```bash
npm run build    # production build
npm start        # serve the production build
npm run lint     # lint
```

## ⚙️ Environment Variables

`.env`:

```env
CACHE_TTL_SECONDS=60
```

| Variable            | Default | Purpose                                                     |
| ------------------- | ------- | ----------------------------------------------------------- |
| `CACHE_TTL_SECONDS` | `60`    | `revalidate` window for the server-side PokeAPI data cache. |

## 🏗️ Project Structure

```text
messages/                # next-intl translation dictionaries (en, ru)
src/
├── app/
│   ├── globals.scss            # theme variables + base styles
│   ├── not-found.tsx           # global (non-localized) fallback
│   ├── api/csv/route.ts        # server route handler: CSV generation
│   └── [locale]/
│       ├── layout.tsx          # shared layout + providers (root)
│       ├── page.tsx            # search results page (SSR)
│       ├── loading.tsx         # streaming loading UI
│       ├── error.tsx           # error boundary
│       ├── not-found.tsx       # localized 404
│       ├── [...rest]/page.tsx  # catch-all -> notFound()
│       └── about/page.tsx      # statically generated About (SSG)
├── components/                 # server & client components
├── contexts/ThemeContext.tsx   # theme context
├── hooks/useTheme.ts           # theme hook
├── i18n/                       # routing, navigation, request config
├── lib/
│   ├── pokemon.ts              # server-side PokeAPI data layer
│   ├── csv.ts                  # CSV builder
│   ├── actions.ts              # search server action
│   └── search-params.ts        # locale-aware href helper
├── store/                      # Redux (selection state) + per-request provider
├── types/                      # shared TypeScript types
└── middleware.ts               # next-intl locale middleware
```

## 🌐 Internationalization

Routes are prefixed with the locale (`/en`, `/ru`). The default locale is
English. Switching languages is handled client-side by the language switcher in
the header; all navigation goes through `next-intl`'s `Link` / `useRouter`.

## 📤 CSV Export

Ticking Pokemon cards stores them in Redux. The flyout submits a native form
`POST` to `/api/csv`; the route handler compiles the CSV on the server and
returns it with `Content-Disposition: attachment` so the browser downloads it.
