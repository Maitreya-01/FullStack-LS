# Django Unchained — Wild West Bounty API

**Roll number:** _fill in yours here_

## Frontier picked

🎯 **Bounty Board.** You run the town's bounty office. Each `Bounty` is a wanted
poster: an outlaw's name (`target_name`), the reward on their head (`reward`),
and whether they're still on the loose (`status: "wanted"`) or already brought
in (`status: "captured"`).

## Setup

```bash
git clone <this-repo-url>
cd <this-repo>
python -m venv venv && source venv/bin/activate   # optional but recommended
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API is now live at `http://127.0.0.1:8000/api/`.

## Endpoints

| Method | Path | Notes |
|---|---|---|
| POST | `/api/auth/register/` | `{ "username": "...", "password": "..." }` |
| POST | `/api/auth/login/` | Returns `{ "access": "...", "refresh": "..." }` |
| POST | `/api/auth/refresh/` | `{ "refresh": "..." }` -> new `access` |
| GET | `/api/bounties/` | List *your* bounties |
| POST | `/api/bounties/` | Create a bounty, owned by you |
| GET/PUT/PATCH/DELETE | `/api/bounties/<id>/` | Only works on bounties you own |

Send the access token as `Authorization: Bearer <token>` on every
`/api/bounties/...` call.

A bounty object looks like:

```json
{
  "id": 1,
  "target_name": "Billy the Kid",
  "reward": "500.00",
  "status": "wanted",
  "description": "",
  "location": "",
  "danger_level": 1,
  "owner": "wyatt",
  "created_at": "...",
  "updated_at": "..."
}
```

`description`, `location`, and `danger_level` are extra flavor fields on top
of the required three (`target_name`, `reward`, `status`).

## How the town is defended

**Auth & ownership.** Every `/api/bounties/...` view requires a valid JWT
(`IsAuthenticated`). The queryset behind the list/detail views is always
filtered down to `Bounty.objects.filter(owner=request.user)` *before*
anything else happens, and an extra `IsOwner` object-permission check
double-guards single-object operations. The practical effect: a request for
someone else's bounty ID doesn't return a "403 not yours" (which would at
least confirm the ID exists) — it returns a flat `404`, exactly as if the
object didn't exist at all. Guessing or incrementing IDs gets you nothing to
work with.

**Input validation.** The serializer rejects negative rewards and any
`status` value outside `wanted`/`captured` with a normal `400`, and malformed
JSON bodies are caught by DRF's parser and also turned into a clean `400`
instead of a stack trace.

**Information leaks.** A custom `EXCEPTION_HANDLER`
(`bounties.views.wild_west_exception_handler`) wraps DRF's default handler.
Anything DRF already knows how to shape (validation errors, auth errors,
permission errors, throttling) passes through unchanged. Anything
*unexpected* — a genuine server-side bug — gets logged server-side and
returned to the client as a flat, generic `500` message with no traceback,
no internal paths, no exception class names.

## Bonus attempted

### Rate limiting (throttling)

Two layers, both using DRF's throttle framework:

- **Global defaults** (`settings.REST_FRAMEWORK['DEFAULT_THROTTLE_CLASSES']`):
  `AnonRateThrottle` (20/min) and `UserRateThrottle` (60/min) apply to the
  bounty endpoints out of the box.
- **A custom `AuthRateThrottle`** (`bounties/throttles.py`), scoped to
  `register` / `login` / `refresh` specifically, at `10/min` per IP. Auth
  endpoints are the highest-value target for a brute-force outlaw trying
  passwords, so they get a tighter, separate budget from everything else —
  hammering `/api/auth/login/` doesn't eat into (or get masked by) the
  general user/anon throttle, and vice versa.

Rates live in `settings.py` under `REST_FRAMEWORK['DEFAULT_THROTTLE_RATES']`
if you want to tune them.

### Caching (with invalidation)

`GET /api/bounties/` is the read-heavy endpoint, so it's cached using
Django's low-level cache API (`django.core.cache.cache`) with the built-in
`LocMemCache` backend — no Redis/Memcached process required, so
`runserver` still boots standalone per the assignment's constraints.

- Cache key is **scoped per user** (`bounty-list:user:<id>`), so nobody can
  ever be served another user's cached page.
- TTL is 60s (`settings.BOUNTY_LIST_CACHE_TTL`).
- **Invalidation:** any `create`, `update`, or `delete` on a bounty calls
  `cache.delete(...)` on that owner's list-cache key immediately
  (`perform_create` / `perform_update` / `perform_destroy` in
  `BountyViewSet`). So a write is always immediately visible on the very
  next list call — the cache never serves stale data after a write, it just
  saves repeat DB hits between writes.

This was manually verified end-to-end: list (populates cache) → create a
second bounty → list again → the new bounty shows up immediately, not after
the TTL expires.

## Project layout

```
.
├── manage.py
├── requirements.txt
├── bounty_project/
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
├── bounties/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── urls.py
│   ├── permissions.py
│   ├── throttles.py
│   ├── admin.py
│   └── migrations/
└── README.md
```
