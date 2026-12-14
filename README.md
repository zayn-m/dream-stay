# Dream Stay

A booking website for a small 3-room hotel. Guests pick dates, book a room, and use their confirmation code to view, cancel or review their booking.

## Requirements

- Node.js 22 (`nvm use`)
- pnpm (`corepack enable`)
- PostgreSQL, running

## Setup

```bash
pnpm install
createdb dream_stay
cp .env.example .env
```

Set `DATABASE_URL` in `.env` to your database, e.g. `postgres://USER:PASSWORD@localhost:5432/dream_stay` (Postgres.app: your Mac username, no password).

```bash
pnpm db:migrate
pnpm db:seed
```

Try `DS-SEED07` to leave a review, `DS-SEED10` to cancel.

## Run

```bash
pnpm dev
```

Open http://localhost:3000.

