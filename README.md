# Renh admin

Internal admin site for Renh. Plain HTML, CSS and JavaScript, no build step. Talks to the Renh API.

## Run it

1. Start the API (`cd api && npm run dev`, default `http://localhost:4000`).
2. Make sure the API allows this site's origin: `CORS_ORIGINS` in `api/.env` must include
   `http://localhost:5501` and `http://127.0.0.1:5501` (both are in the new `.env.example`).
3. Serve this folder on port 5501: `npm start`, or VS Code Live Server (port is set in `.vscode/settings.json`).
4. Sign in with an account whose role is `admin` (dev seed: `admin@renh.example` / `Admin12345!`).

Set the API address in `js/config.js`. For production, generate that file at deploy time.

## What is connected to the API

Every screen is live. Lists are paged, searched and filtered on the server (10 per page).

| Screen | Endpoints | Needs permission |
| --- | --- | --- |
| Sign in, two-step code, sign out | `POST /auth/login`, `/auth/2fa`, `/auth/refresh`, `/auth/logout` | none |
| Overview | `GET /admin/stats` (incl. rent per month), `/admin/users`, `/admin/listings`, `/admin/applications` | each panel only appears if you may see its data |
| Landlords, Tenants | `GET /admin/users`; `POST /admin/users/:id/verification`, `/suspend`, `/reactivate` | `users.view`, `users.manage` |
| Listings | `GET /admin/listings`; `POST /admin/listings/:id/approve`, `/take-down` | `listings.review` |
| Applications | `GET /admin/applications`; `POST .../approve`, `/reject` | `applications.review` |
| Agreements | `GET/POST /admin/agreements`; `POST .../activate`, `/end`, `/terminate` | `agreements.manage` |
| Payments | `GET/POST /admin/payments`; `POST .../mark-paid`, `/mark-failed` | `payments.view`, `payments.manage` |
| Teams | `GET/POST /admin/team`; `PATCH /admin/team/:id`; `POST .../suspend`, `/reactivate` | `team.manage` |
| Roles | `GET/POST /admin/roles`; `PATCH/DELETE /admin/roles/:id`; `GET /admin/permissions` | `roles.manage` (view: `team.manage`) |
| Audit log | `GET /admin/audit` | `audit.view` |
| Settings | `PATCH /me`, `POST /me/password`, `POST /me/2fa/setup|enable|disable`, `GET/PUT /me/notification-preferences` | none |

The sidebar only lists the screens your role can open, and action buttons only appear for permissions you hold. The API
checks every request again, so hiding a button is a convenience, not the protection.

Two-step sign-in: an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password, Authy). If the API is
started with `REQUIRE_ADMIN_2FA=true`, an admin without it is sent straight to Settings → Security to turn it on.

Not built yet: collecting money through a payment gateway (payments are recorded and reconciled by hand), sending email
(invites give the inviter a one-time password to share; notification switches are stored but nothing is emailed),
and photo or document upload (links only).

## Sessions and tokens

- The access token (15 minutes) lives in memory. The refresh token lives in `sessionStorage`, so it disappears when the tab closes.
- A 401 triggers one silent refresh and one retry. If the refresh is refused, the user is sent back to sign in.
- Do not duplicate a signed-in tab: both copies would share one refresh token, and the API treats reuse as theft and ends every session.

## Files

- `index.html`: page shell and Content-Security-Policy
- `js/config.js`: API address
- `js/api.js`: sign in, refresh, JSON requests
- `js/app.js`: screens and actions
- `styles.css`: design styles (same visual design as before, plus sign-in, banners, states and the new screens)
- `AUDIT.md`: findings from reviewing the original code

## Deploying

Serve it as static files with these response headers (a `<meta>` tag cannot set the last one):
`Content-Security-Policy: frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`.
Replace `connect-src ... https:` in `index.html` with your API origin.
# Renh-Admin
