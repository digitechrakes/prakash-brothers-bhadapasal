# प्रकाश ब्रदर्स भाँडा पसल

Nepali-first storefront and PostgreSQL-backed order/enquiry foundation for Prakash Brother's Bhada Pasal, Letang, Morang.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS
- PostgreSQL and Prisma ORM 7
- Zod validation, Lucide icons
- Nepal-first address fields and NPR display

## Local setup

Use Node.js 24.11 or newer. Install dependencies and copy `.env.example` to `.env.local`.

```powershell
npm install
Copy-Item .env.example .env.local
```

Set `DATABASE_URL` to a PostgreSQL database. Generate the Prisma client, apply the migration, and insert the clearly labeled local development sample catalogue:

```powershell
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

The seed command is for local development only. It inserts products marked `isSample` with no price or inventory. Do not seed sample products into a live store. Add genuine products, verified prices, real stock counts, and authentic product photos through the admin dashboard before publishing.

## Admin access

Create a password hash interactively:

```powershell
node scripts/create-admin-hash.mjs
```

Copy the printed `ADMIN_PASSWORD_HASH` into `.env.local`. Set `ADMIN_EMAIL` and a random `SESSION_SECRET` of at least 32 characters. For example, generate a session secret with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"
```

Restart Next.js after changing environment variables and open `/admin`. Admin routes use an HTTP-only, signed, eight-hour cookie; product, order, enquiry, and content endpoints verify it server-side. The initial admin login uses one configured administrator. User account registration and customer sign-in are not enabled in this release.

## Database

`prisma/schema.prisma` contains the normalized models for users and addresses, products and variants, inventory, categories, carts and wishlists, orders and status history, payment records, coupons, reviews, wholesale enquiries, and site settings.

- `npm run db:migrate` creates/applies a development migration.
- `npm run db:deploy` applies committed migrations in deployment.
- `npm run db:studio` opens Prisma Studio.

Configure PostgreSQL backups and connection pooling with your hosting provider before launch. Order requests and wholesale enquiries are saved in PostgreSQL. Inventory is checked when a request arrives and reserved transactionally when an administrator confirms an order.

## Orders, payments, and delivery

Checkout validates Nepal mobile numbers, persists the address and requested products, and calculates prices only from server-side catalogue data. It creates a quote request unless every item has a configured price and inventory, the address matches an enabled delivery zone, and an administrator has enabled COD. In that configured case it creates a pending COD order and calculates the total from catalogue prices, the zone fee, and optional tax settings. It never accepts a browser-provided price; payment status remains unpaid and the administrator must confirm the order before it is fulfilled.

eSewa, Khalti, and Fonepay require merchant credentials and server-side payment/callback implementation. COD can be configured by an administrator for confirmed delivery zones; verify the business's own COD terms before enabling it. Customer login, password reset, and upload storage are not enabled. No payment secret or tracking script is hardcoded. Analytics variables are placeholders and no tracking scripts load. The in-memory API rate limit is a local single-instance guard; use shared Redis or equivalent before a multi-instance deployment.

## Deployment checklist

1. Provide a production PostgreSQL database and set `DATABASE_URL`.
2. Set `NEXT_PUBLIC_SITE_URL`, admin credentials and a fresh `SESSION_SECRET`.
3. Run `npm run db:deploy` during release; do not run the sample seed in production.
4. Add authentic optimized product/category images and verified business contact details in `/admin`.
5. Add verified product names, prices, stock, shipping coverage and policies; publish only confirmed records.
6. Configure an approved payment provider and implement server-side signature/callback verification before accepting online payment.
7. Configure object storage for image uploads, shared rate limiting, backups, monitoring, and a consent flow before enabling analytics.
8. Run `npm run typecheck`, `npm run lint`, and `npm run build` in the target deployment environment.

## Environment variables

See `.env.example`. `NEXT_PUBLIC_GSC_VERIFICATION` is optional. GA and Meta IDs are placeholders only: analytics consent and script wiring are not enabled yet.
