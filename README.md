# JM 商贸 Frontend

Vue 3 + Vite + TypeScript H5 client for the JM 商贸 demo platform.

## Development

```bash
pnpm install
pnpm dev
```

The app runs on `http://127.0.0.1:5173` and proxies `/api` to `http://localhost:7001`.

## Useful Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

Copy `.env.example` to `.env` only when you need to override the default API base. Never commit real credentials or tokens.
