# React Forms

Two implementations of the same form — an **uncontrolled** form (native
`FormData` / refs) and a **React Hook Form** version — sharing a single
validation schema. Submissions are stored in Redux and shown as cards on the
main page.

## Tech stack

- React 19 + TypeScript + Vite
- Redux Toolkit (submissions history + countries list)
- React Hook Form + `@hookform/resolvers`
- Zod (shared validation schema)
- Vitest + React Testing Library

## Scripts

```bash
npm run dev            # start the dev server
npm run build          # type-check + production build
npm run lint           # eslint
npm run format:fix     # prettier --write
npm run test           # vitest (watch)
npm run test:run       # vitest (single run)
npm run test:coverage  # vitest with coverage report
```

## Features

- Accessible modal via React Portal (focus trap, Esc, click-outside,
  focus restore).
- Uncontrolled form validated **on submit only**.
- React Hook Form with **live validation**; submit disabled while invalid.
- Fields: name, age, email, gender, Terms checkbox, image upload (PNG/JPEG →
  base64), password + confirm with a strength indicator, and a country
  autocomplete validated against the list stored in Redux.
- Newly added submission card is briefly highlighted.
