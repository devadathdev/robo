# RoboBuddy Website v2.0

Full-stack responsive product platform for **RoboBuddy** built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Auth.js, Resend, and Cloudinary.

> **"One intelligent companion. Multiple possibilities."**

## Architecture & Directory Structure

- `app/(public)/` — Public brand pages: Home (`/`), Product Catalogue (`/products`), Edition Details (`/products/[slug]`), Technology (`/technology`), About (`/about`), Contact & Enquiry (`/contact`), FAQ (`/faq`), Privacy Policy (`/privacy`), and Terms (`/terms`).
- `app/admin/` — Invite-only, role-restricted Admin Portal (`/admin/login`, `/admin/dashboard`, `/admin/products`, `/admin/enquiries`, `/admin/faqs`, `/admin/content`).
- `app/api/` — Public & authenticated REST route handlers (`products`, `faqs`, `enquiries`, `auth/[...nextauth]`, `admin/*`, `upload`).
- `services/` — Business logic layer (`product.service.ts`, `enquiry.service.ts`, `faq.service.ts`, `content.service.ts`).
- `lib/` — Prisma client, Auth.js + Argon2id config, RBAC permissions, Zod schemas, rate limiting (Upstash Redis with in-memory fallback), Resend email outbox, and Cloudinary upload validation.
- `prisma/` — PostgreSQL schema (`schema.prisma`) and seed script (`seed.ts`).
- `tests/` — Vitest unit/integration tests and Playwright E2E tests.

## Quick Start

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `AUTH_SECRET`, and optional `RESEND_API_KEY`, `CLOUDINARY_*`, and `UPSTASH_REDIS_*` values.

3. **Run Prisma migrations and seed initial data:**

   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

   `db:seed` creates the four RoboBuddy editions (`personal`, `kids`, `work`, `edu`), initial FAQs, structured site content, and the initial `SUPER_ADMIN` user configured via `ADMIN_SEED_EMAIL` and `ADMIN_SEED_PASSWORD`.

4. **Start development server:**

   ```bash
   npm run dev
   ```

5. **Run checks and tests:**

   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```

### Windows local development

If Prisma cannot connect to a local PostgreSQL server through `localhost`, use
`127.0.0.1` in `DATABASE_URL`. Load the variables in `.env` into the process
before running the seed script so the configured administrator credentials are used.

If dependencies must be installed in a separate `RoboBuddy-runtime` copy,
run `node scripts/sync-runtime.cjs <absolute-runtime-directory>` from this
checkout to mirror source edits into that copy. Restart the dev server after
dependency changes. Deleted files must be removed from the runtime copy manually.
