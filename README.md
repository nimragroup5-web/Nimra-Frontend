# Plotline Admin

A JavaScript-only React starter for the Plotline Admin sign-in experience. It
uses Vite, React Router, Zod validation, and a small fetch-based API layer.

## Getting started

```sh
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the base URL of your backend. The sign-in
page is ready to call `POST /auth/login`; it expects a response shaped like:

```json
{
  "accessToken": "your-token",
  "user": {
    "email": "admin@example.com",
    "name": "Admin"
  }
}
```

There is no mock authentication. Until an API base URL and login endpoint are
available, valid credentials produce a clear configuration message. The demo
credentials on the sign-in page only autofill the form.

## Project structure

```text
src/
  api/           HTTP client and endpoint modules
  app/           Application and route configuration
  components/    Reusable UI and authentication components
  hooks/         React hooks
  middleware/    Shared request and response processing
  pages/         Route-level screens
  providers/     Application state providers
  schemas/       Zod validation schemas
  styles/        Global and page styles
  utils/         Small shared utilities
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build in `dist/`
- `npm run preview` — serve the production build locally
