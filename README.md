# DriveShield Demo

A production-build-tested Next.js landing page for DriveShield.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Upload the contents of this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep **Root Directory** set to the repository root (`./`).
4. Vercel will detect Next.js and run `npm run build`.

The ZIP is intentionally packaged with `app`, `package.json`, and `vercel.json` at its top level. Do not upload a parent directory that contains this project as a nested folder.

## Validation

Validated with Node.js 22, Next.js 16.2.10, React 19.2.7, and `npm run build`.

## Demo limitations

The waitlist form is front-end only and does not store data. Payments, authentication, databases, email and production claims workflows are not connected.
