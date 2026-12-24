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
| `TB_SUPPORT_EMAIL` | Support email in help modal | `support@trustbaazaar.in` (placeholder) |
| `TB_SUPPORT_PHONE` | Support phone in help modal | `+91 00000 00000` (placeholder) |
| `TB_LOGO_URL` | Logo image URL | empty (set your own) |
| `TB_PRIMARY_COLOR` | Brand colour | `#2563eb` |

Before going live, replace the support email, phone and logo with the owner's real details.

## 2. Required secrets

Copy `.env.example` to `.env` on the server and fill in the real values.
Never commit `.env` or any secret to git. Rotate any secret that was ever shared in chat or in a repo.

## 3. Run with Docker (recommended on a VPS)

```bash
cp .env.example .env          # then edit: TB_* values, BASE_* URLs, secrets
docker compose up -d --build
docker compose logs -f
```

Point `trustbaazaar.in` (or a subdomain such as `pay-staging.trustbaazaar.in`) at the server
and put a reverse proxy with HTTPS (Caddy or Nginx + Let's Encrypt) in front of the ports.

## 4. Hostinger notes

- Shared (cPanel) Hostinger plans usually cannot run this: it needs Node 24, a long-running
  process, a native SQLite build and Docker-style deployment.
- Use a Hostinger **VPS** (Docker template or Ubuntu) for staging.
- Alternative for quick staging: Render (`render.yaml` is included).

## 5. Pre-staging checklist

- [ ] `TB_*` brand variables set and checked on the checkout page
- [ ] Support email and phone are real
- [ ] Logo displays correctly
- [ ] `npm test` (or the per-package suites) passes on Node 24
- [ ] Test payments only, with isolated test accounts
- [ ] Each payment reconciled against the bank's official records
- [ ] Legal / compliance advice obtained before any live money
