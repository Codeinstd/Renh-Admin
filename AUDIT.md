# Audit of the original admin code

Reviewed: `index.html`, `app.js` (39 KB, 60 lines), `styles.css`, README. The design and layout are good and were kept.

## Fixed

| # | Finding | Why it matters | Fix |
| --- | --- | --- | --- |
| 1 | All data was hard-coded, with records saved in `localStorage` (including customer names and emails) | Personal data left on the machine, nothing was real | Live data from the API; only sample sections still use `localStorage`, and sign-out clears live records from memory |
| 2 | No authentication | Anyone with the URL saw everything | Sign-in screen, admin-only role check, token refresh, sign-out |
| 3 | Unescaped values in HTML: table initials, filter text, dialog titles, the search box value only escaped quotes | Stored XSS as soon as names come from users | Every value from data goes through `esc()`; tested with a landlord named `<img onerror=...>` and a listing description containing `<script>` |
| 4 | CSV export did not neutralise `=`, `+`, `-`, `@` and had no BOM | Formula injection in Excel; the naira sign shows garbled | Prefix with `'`, add BOM; export now matches the filtered table (header and rows had different column counts before) |
| 5 | Actions pretended to work: "Retry payout" marked a payment Paid, "Send rent reminder" showed a toast, 2FA and sign-in-alert switches, fake sessions list, password change | An admin could believe a payout or security setting changed when nothing happened | Removed or disabled, and sample screens are labelled |
| 6 | Hard-coded demo logic: "Review" buttons matched the names `Amaka Nwosu`/`Greenfield Court`; "Retry payout" looked for `Ngozi Eze`; tenant details keyed by name; invented document names, view counts, dates ("Thursday, December 17, 2026"), user name | Wrong record opened, wrong record changed; names collide (Ngozi Eze was a landlord, tenant and applicant) | Records are opened and changed by id |
| 7 | Filter matched any cell equal to the status text | A tenant named "Active" would match | Filter checks the status columns only |
| 8 | Low contrast text: muted greys 2.65 to 3.16 : 1, sidebar section labels 3.98 : 1 (need 4.5 : 1) | Hard to read | Darkened to about 4.8 : 1 |
| 9 | Dialogs: no focus trap, Escape only worked while focus was inside, focus not restored; row menu button labelled "More actions" for every row | Keyboard and screen-reader users | Trap, global Escape, focus restore, per-row labels, `aria-current` on nav, `role="alert"` on errors |
| 10 | One 866-line file, `app.js` shipped on one long line per function | Hard to review or diff | Split into `config.js`, `api.js`, `app.js`, formatted |

## Added

- Content-Security-Policy (no inline scripts), `noindex`, no third-party scripts.
- Loading, error and retry states for every API-backed screen; confirmation before suspend and take-down; buttons disabled while a request runs.

## API changes made for this

- New: `GET /admin/users`, `GET /admin/users/:id`, `POST /admin/users/:id/verification|suspend|reactivate`; `pendingVerifications` in `GET /admin/stats`.
- Suspending revokes the account's refresh tokens.
- Listing photo links must be `http(s)` (the validator accepted `javascript:` URLs).
- CORS origins for the admin dev server added to `.env.example`.

## Closed in the second round

| Was open | Now |
| --- | --- |
| A suspended user's token kept working for up to 15 minutes | Every request checks the account is still active, so a suspension takes effect at once (`403 suspended`; the admin signs the person out) |
| One flat "admin" role | Staff roles are sets of permissions (`users.manage`, `payments.manage`, ...). Built-in: Super admin, Property manager, Finance, Support. Custom roles can be created, edited and deleted. Each `/admin` route names the permission it needs |
| Teams and Roles were sample data | Real: invite, change role, suspend, reactivate; roles with a permission checklist; people cannot change or suspend themselves; the Super admin role is locked |
| No audit log | Every admin change is recorded with who did it (`/admin/audit`, shown in the new Audit log screen) |
| Lists loaded the newest 200 and searched in the browser | Server-side paging, search and status filters on every list; CSV export walks all pages |
| Applications, payments, agreements had no endpoints | Built, with state rules (an agreement needs an approved application; activating it marks the home let and ending it puts it back) |
| Notification switches were browser-only | Stored per account (`/me/notification-preferences`) |
| No two-step sign-in | Authenticator-app codes (RFC 6238). Secrets are encrypted at rest, a code works once, sign-in is a two-step exchange, and `REQUIRE_ADMIN_2FA=true` makes it mandatory for admins |
| Password change was disabled | `POST /me/password`: checks the current password, signs out other devices, returns a fresh session |
| Hidden text in the table header widened the page on phones | Fixed |

## Still open

1. **Payment gateway.** Payments are a ledger that staff record and reconcile by hand. Taking money (Paystack or Flutterwave), webhooks and landlord payouts need that decision.
2. **Email and SMS.** Nothing is sent. Invites hand the inviter a one-time password to pass on, and the notification switches are stored but not acted on.
3. **Uploads.** Listing photos and application documents are links; there is no file storage yet.
4. **Landlord side of applications.** Landlords cannot yet see applications for their own homes (only tenants and staff can).
5. **Two-step sign-in extras.** No backup codes and no QR code (the setup key is typed in). Losing the phone means another Super admin must reset the account in the database.
6. **Rate limits are in memory,** per API process. Move them to Redis before running more than one server.
7. **Do not duplicate a signed-in admin tab:** both copies share one refresh token and the API treats reuse as theft.
