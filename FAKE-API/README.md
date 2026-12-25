# SabziDev API

Minimal Express backend for the dashboard mock data.

## Local

```bash
npm install
npm run dev
```

API:
- GET `/stats`
- GET `/payment`
- GET `/admins`
- GET `/authors`
- GET `/projects`
- PATCH `/payment`
- PATCH `/admins/:id`

Payment PATCH body:

```json
{
  "cardNumber": "1000000000000000"
}
```

Admin PATCH example:

```json
{
  "settings": {
    "account": [],
    "application": []
  }
}
```

The database is stored in `db.json`. PATCH requests update this file.

## Vercel

This project is intentionally simple. Important: Vercel Serverless Functions do NOT provide reliable persistent local filesystem storage. Therefore, `db.json` updates are not suitable for production persistence on Vercel.

For a demo, the API can run, but changes may disappear after a new deployment or when the serverless instance is replaced.

For real persistence, replace `db.json` with a database such as Neon/Postgres, Supabase, MongoDB Atlas, or another external database.

If deploying this exact demo to Vercel, use the project root and let Vercel detect the Node project. The `vercel.json` file is included for routing.
