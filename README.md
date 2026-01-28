# Drizzle ORM POC: Users & Products (SQLite)

This is a minimal, complete demo of Drizzle ORM using SQLite with an Express API to manage users and products. Includes schema, CRUD, migrations config, seeds, and tests.

## Tech
- Drizzle ORM + drizzle-kit (SQLite)
- Express + Zod for validation
- TypeScript + TSX runner
- Vitest for quick tests

## Setup
1. Copy `.env.example` to `.env` and adjust if needed.
2. Install deps.
3. Generate and migrate schema (optional for SQLite, but good for POC docs).
4. Seed sample data.
5. Run API.

### Commands
```bash
cp .env.example .env
npm install
# Generate SQL from schema and apply migrations
npx drizzle-kit generate
npx drizzle-kit push
# Seed
npm run seed
# Dev API
npm run dev
```

API will run at `http://localhost:3000`.

### Routes
- GET `/` health
- Users
  - GET `/users`
  - GET `/users/:id`
  - POST `/users` { email, name }
  - PUT `/users/:id` { email?, name? }
  - DELETE `/users/:id`
- Products
  - GET `/products`
  - GET `/products/:id`
  - POST `/products` { name, description?, price, ownerId }
  - PUT `/products/:id` { name?, description?, price?, ownerId? }
  - DELETE `/products/:id`

## Notes on Drizzle
- Schema in `src/db/schema.ts` defines tables and relations.
- Client in `src/db/client.ts` uses `better-sqlite3` adapter with `drizzle-orm/better-sqlite3`.
- Drizzle operations are type-safe; `.insert(...).values(...).returning()` returns typed rows.
- `drizzle.config.ts` is set for SQLite with migrations output under `drizzle/`.
- You can open GUI with `npx drizzle-kit studio`.

## Tests
Run tests:
```bash
npm run test
```

## Troubleshooting
- If TypeScript complains about Node globals, add `@types/node` dev dep.
- Delete `data/dev.sqlite3` to reset DB.
