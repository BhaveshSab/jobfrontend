# jobautomation storefront

A production-oriented Next.js storefront for **jobautomation**, a local, BYOK job-discovery, email-verification, and human-reviewed outreach pipeline. The site sells one-time access for **₹399 Early Bird** (first 50 paid orders) and **₹499 standard**, with Razorpay UPI/cards/netbanking, gated private downloads, recovery, and an authenticated admin console.

## Run locally / mock mode

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. Blank `DATABASE_URL` and Razorpay credentials intentionally enable a local in-memory adapter and simulated checkout. No real charge, email, database, or release artifact is required for the UI to build and run. In-memory orders reset when the server restarts; this is a preview adapter, not a production database.

The downloadable product zip is **not** included in this repository and is never placed in `public/`. See [Private releases](#private-releases) before testing a real download.

## Database (PostgreSQL + Prisma)

1. Set `DATABASE_URL` in `.env.local` to a PostgreSQL connection string.
2. Generate the client and apply the included initial migration:

   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

3. Restart the app. With a database configured, orders, hashed download tokens, OTPs, and release metadata use Prisma/PostgreSQL instead of memory.

`npm run build` runs Prisma generation when `DATABASE_URL` is present or during Vercel builds. Local mock builds with a blank database URL skip generation; Vercel blank-database builds use a build-only placeholder, while runtime remains in-memory mock mode.

## Private releases

For local/VPS delivery, put the real zip at:

```text
private_releases/jobautomation-v1.0.0.zip
```

Then seed its version, size, SHA-256 checksum, and storage key:

```bash
RELEASE_FILE=private_releases/jobautomation-v1.0.0.zip npm run release:seed
```

For Vercel Private Blob, set `RELEASE_STORAGE_MODE=blob`, upload the zip as a private Blob, and seed with `RELEASE_STORAGE_KEY` set to the Blob pathname. On Vercel the SDK uses OIDC automatically; set `BLOB_STORE_ID` when your store requires an explicit store ID. For local Blob development, set the server-only `BLOB_READ_WRITE_TOKEN` fallback. With `RELEASE_STORAGE_MODE=local` (the default), the route streams from `private_releases/` instead. The download route never exposes a static public zip URL. Zip artifacts are gitignored.

## Environment variables

Copy `.env.example` and fill only what you need. All values in that file are blank placeholders; blank checkout/storage modes use the safe defaults (`razorpay` and `local`).

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string; blank = in-memory mock |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Server-side Razorpay SDK credentials |
| `RAZORPAY_WEBHOOK_SECRET` | Secret for raw-body webhook HMAC verification |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Public Razorpay key ID used by Checkout |
| `NEXT_PUBLIC_CHECKOUT_MODE` | `razorpay` or `topmate` |
| `NEXT_PUBLIC_TOPMATE_URL` | Temporary Topmate checkout URL |
| `NEXT_PUBLIC_DEMO_VIDEO_URL` | YouTube, Loom, or MP4 demo URL |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Public support email |
| `PRIVATE_UPDATES_INVITE_URL` | Server-only invite rendered after valid paid-order validation |
| `RELEASE_STORAGE_MODE` | `blob` or `local` (blank defaults to `local`) |
| `BLOB_STORE_ID` | Optional Blob store ID for Vercel OIDC authentication |
| `BLOB_READ_WRITE_TOKEN` | Server-only local-development Blob token fallback |
| `RESEND_API_KEY`, `EMAIL_FROM` | Transactional email adapter |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `SES_FROM_EMAIL` | Optional AWS SES fallback |
| `ADMIN_PASSWORD_HASH` | SHA-256 hex or `scrypt$salt$hex` admin password hash |
| `ADMIN_SESSION_SECRET` | Optional admin cookie HMAC secret (defaults to the password hash locally) |
| `APP_BASE_URL` | Public HTTPS origin used in receipt/recovery links |
| `IP_HASH_SALT` | Salt for pseudonymous IP rate-limit hashes |
| `ALLOW_MOCK_PAYMENTS` | Explicitly enable simulated payments in a deployed preview |

Optional release-seed variables: `RELEASE_FILE`, `RELEASE_VERSION`, `RELEASE_STORAGE_KEY`, and `RELEASE_CHANGELOG`.

### Admin password hash

Generate a SHA-256 hash locally without putting the password in chat:

```bash
node -e "console.log(require('crypto').createHash('sha256').update(process.argv[1]).digest('hex'))' 'your-local-password'
```

Set the resulting hex as `ADMIN_PASSWORD_HASH`. `/admin` returns 404 until admin authentication is configured.

## Razorpay Test Mode checklist

1. Create Razorpay **Test Mode** credentials and use an `rzp_test_...` key ID. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `NEXT_PUBLIC_RAZORPAY_KEY_ID` (the public key ID).
2. Set `NEXT_PUBLIC_CHECKOUT_MODE=razorpay`, `APP_BASE_URL` to the public HTTPS origin, and configure the Razorpay webhook for `payment.captured`, `order.paid`, and `refund.processed`. Copy the webhook signing secret to `RAZORPAY_WEBHOOK_SECRET`.
3. Configure `RESEND_API_KEY` and `EMAIL_FROM` (or the AWS SES variables) for real receipts. Without them, the console adapter logs only the email subject.
4. Start with `npm run dev`, complete checkout using Razorpay Test Mode UPI/cards/netbanking, and verify the paid order and download email. Use the dashboard webhook logs to test a buyer closing the checkout tab.
5. Seed a private release and test `/api/download/[token]`. Check expiry, usage limits, `/recover`, refund revocation, and `/admin` before going live.

Do not put real secrets in chat, source control, client components, or `NEXT_PUBLIC_*` variables.

## Verification

```bash
npm test          # 27 unit/integration tests
npm run typecheck
npm run build
```

Tests cover server-side pricing and tampered amounts, valid/tampered HMAC signatures, raw-body webhooks and duplicate/refund events, download policy and concurrent claims, uniform recovery responses, OTP expiry/attempt limits, and private-artifact/config separation.

## Main routes

- `/` — conversion landing page and interactive workflow previews
- `/terms`, `/privacy`, `/refund-policy`, `/shipping-delivery`, `/contact`
- `/success` — noindex/no-referrer post-purchase download page
- `/recover` — email + 6-digit OTP recovery
- `/admin` — HMAC-session-protected orders/releases console
- `/api/pricing`, `/api/checkout/*`, `/api/webhooks/razorpay`, `/api/download/[token]`, `/api/recover/*`

## Security boundaries

Raw download tokens and OTPs are only returned to the buyer and are stored as SHA-256 hashes. Payment signatures are compared with timing-safe equality. Download counters use guarded Prisma transactions. API responses use `no-store`; `/success` uses `noindex`, `nofollow`, and `Referrer-Policy: no-referrer`. Public brand config is in `src/config/site.ts`; private configuration is isolated in `src/config/server.ts` and is never imported by client components.
