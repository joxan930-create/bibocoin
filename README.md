# BIBOCOIN — Telegram Mini App & Admin Dashboard

Production-ready Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion + Supabase + Telegram Bot (`@bibocoin_bot`) application.

## Setup Steps

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the SQL migration in your Supabase project SQL Editor:
   `supabase/migrations/001_initial_schema.sql`
3. Copy `.env.example` to `.env.local` and fill in your Supabase & Telegram credentials (you can swap `TELEGRAM_BOT_TOKEN` anytime).
4. Deploy to Vercel and set all environment variables in Vercel Project Settings.
5. Register the webhook for `@bibocoin_bot`:
   ```bash
   curl -X POST "https://api.telegram.org/bot<BOT_TOKEN>/setWebhook" \
     -H "Content-Type: application/json" \
     -d '{"url": "https://<YOUR_VERCEL_DOMAIN>/api/bot/webhook", "secret_token": "<TELEGRAM_WEBHOOK_SECRET>"}'
   ```
6. Configure `/newapp` and `/setmenubutton` in `@BotFather` pointing to your deployed URL.
7. Access `/admin` inside the Mini App using `@joxandev` (or any account listed in `admin_users`).
