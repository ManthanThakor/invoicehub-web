# InvoiceHub Web

GST-compliant invoicing and business management frontend built with Next.js 16.

**Live:** [https://invoicehub-web.netlify.app](https://invoicehub-web.netlify.app)

## Tech Stack

- **Framework:** Next.js 16 + React 19
- **Styling:** Tailwind CSS 4
- **State:** Zustand + TanStack React Query
- **Forms:** React Hook Form + Zod
- **Charts:** Recharts

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deployment

Deployed on Netlify via GitHub integration. Pushes to `main` auto-deploy.
