# Shree Masale

Modern Next.js 15 website for Shree Masale, an organic Indian spices brand serving B2C customers and B2B bulk buyers worldwide.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Zod validation
- Resend-compatible API routes

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment

Set these values in Vercel:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999
RESEND_API_KEY=your_resend_key
RESEND_FROM_EMAIL=Shree Masale <orders@your-domain.com>
RESEND_TO_EMAIL=sales@your-domain.com
```

Forms work locally without a Resend key and will report successful local capture. In production, add the Resend values to receive email notifications.

## Deploy

1. Push this folder to GitHub.
2. Import the repository into Vercel.
3. Add the environment variables above.
4. Deploy.
