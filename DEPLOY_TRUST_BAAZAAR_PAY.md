# Trust Baazaar Pay — Staging Deployment Guide

This is the Trust Baazaar branded build of YOUPI PG V2.
**Staging / testing only.** Do not take real customer payments on trustbaazaar.in
until legal, compliance and bank requirements have been checked (see README notice).

## 1. Brand settings (environment variables)

Brand is controlled by env vars, so staging and production can differ without code changes.

| Variable | Purpose | Default |
| --- | --- | --- |
| `TB_BUSINESS_NAME` | Merchant name shown on checkout | `Trust Baazaar` |
| `TB_APP_NAME` | App / gateway name | `Trust Baazaar Pay` |
| `TB_POWERED_BY` | "Powered by" text | `Trust Baazaar Pay` |
| `TB_SUPPORT_EMAIL` | Customer support email (help modal) | `trustbaazaarsupport@gmail.com` |
| `TB_SUPPORT_PHONE` | Customer support phone (help modal) | `9327211924` |
| `TB_PAYMENT_CONFIRM_EMAIL` | Payment confirmation email (help modal) | `mohammadaaqib4053@gmail.com` |
| `TB_PAYMENT_CONFIRM_PHONE` | Payment confirmation phone (help modal) | `9304223716` |
| `TB_LOGO_URL` | Logo image URL | `/assets/trust-baazaar-logo.jpeg` (served from `apps/checkout-portal/public/assets`) |
| `TB_PRIMARY_COLOR` | Brand colour | `#2563eb` |

Support and payment-confirmation contacts are shown to customers in the help modal. Confirm they are monitored before going live.

## 2. Required secrets

Copy `.env.example` to `.env` on the server and fill in the real values.
Never commit `.env` or any secret to git. Rotate any secret that was ever shared in chat or in a repo.

## 3. Staging domain

Staging runs at `https://pay.trustbaazaar.in`. Set these in `.env` on the server:

```
BASE_PAYMENT_API_URL=https://pay.trustbaazaar.in
BASE_CHECKOUT_URL=https://pay.trustbaazaar.in
BASE_ADMIN_URL=https://pay.trustbaazaar.in
YOUPI_ALLOWED_ORIGINS=https://pay.trustbaazaar.in
YOUPI_ALLOWED_RETURN_ORIGINS=https://pay.trustbaazaar.in
```

Create a DNS `A` record for `pay` pointing to the VPS IP. Let the reverse proxy issue the HTTPS certificate.

## 4. Run with Docker (recommended on a VPS)

```bash
cp .env.example .env          # then edit: TB_* values, BASE_* URLs, secrets
docker compose up -d --build
docker compose logs -f
```

Point `trustbaazaar.in` (or a subdomain such as `pay-staging.trustbaazaar.in`) at the server
and put a reverse proxy with HTTPS (Caddy or Nginx + Let's Encrypt) in front of the ports.

## 5. Hostinger notes

- Shared (cPanel) Hostinger plans usually cannot run this: it needs Node 24, a long-running
  process, a native SQLite build and Docker-style deployment.
- Use a Hostinger **VPS** (Docker template or Ubuntu) for staging.
- Alternative for quick staging: Render (`render.yaml` is included).

## 6. Pre-staging checklist

- [ ] `TB_*` brand variables set and checked on the checkout page
- [ ] Support and payment-confirmation contacts are monitored
- [ ] Logo displays correctly
- [ ] `npm test` (or the per-package suites) passes on Node 24
- [ ] Test payments only, with isolated test accounts
- [ ] Each payment reconciled against the bank's official records
- [ ] Legal / compliance advice obtained before any live money
