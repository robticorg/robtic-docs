---
title: Developers API
description: Let your own bot use Robtic’s bots on your server — turn on Developer Mode, make a key, call the API.
---

**Note**: The Developers API is coming soon. This page shows how it will work; the Developers section on your server’s page says “Soon” until it opens.

The Developers API lets your own bot or app work with Robtic’s bots on **your** server. For example, your bot can
give staff points when someone wins an event, or show the staff leaderboard on your website.

Today the API works with **Robtic Staff**. More bots are coming.

## 1. Turn on Developer Mode

The Developers section is hidden until you turn it on.

1. Open your account menu and pick **Robtic account** (or add `?settings=developer` to any robtic.org address).
2. Go to **Preferences → Developer**.
3. Turn on **Developer Mode**.

Now every server’s page on the Discord dashboard has a **Developers** section with two pages: **Developers API** and
**API Usage**.

## 2. Make a key

On your server’s page, open **Developers → Developers API** and click **New key**.

1. **Pick the bot** the key is for. A key works with that bot’s API only.
2. **Name it**, so you know which of your bots uses it.
3. **Tick its permissions.** Give it only what it needs: a bot that only gives points needs only
   **Give and take points**.
4. **Pick when it expires**: 7 days, 30 days, 90 days, 1 year, a date you choose, or **Never**.

The key is shown **once**. Copy it and keep it in your bot’s settings or secrets — never in a public repository, a
website or a Discord message. If it leaks, **Revoke** it: it stops working right away, and you can make a new one.

A server can have **3 keys** that work at a time. Expired and revoked keys don’t count.

### Permissions (Robtic Staff)

| Permission | Lets the key |
|---|---|
| `staff:read` | Read the staff list: each member’s status, rank and points. |
| `points:read` | Read balances, point history and the leaderboard. |
| `points:write` | Give and take points, with a reason. |

## 3. Call the API

Send the key in the `Authorization` header. Every answer is JSON.

```bash
curl https://robtic.org/discord/api/staff/v1/me \
  -H "Authorization: Bearer rbt_your_key"
```

```json
{ "guildId": "1100000000000000001", "bot": "staff", "scopes": ["points:read", "points:write"], "limits": { "perMinute": 120, "pointsPerDay": 50000 } }
```

A key belongs to one server, so you never send a server id: the API knows it from the key. See
[Robtic Staff API](/discord/developers/staff) for every endpoint.

## Limits

| Limit | Value |
|---|---|
| Requests | 120 a minute per key |
| One point change | up to 10,000 points either way |
| Points per day | 50,000 per key (given plus taken) |
| Wrong keys | 30 a minute from one address, then a short wait |

Going over a limit answers `429` with a `Retry-After` header (seconds to wait) when there is one.

## Errors

Errors always look the same:

```json
{ "error": { "code": "forbidden", "message": "This key can’t do that: it needs the “points:write” permission." } }
```

| Status | Code | Means |
|---|---|---|
| 400 | `bad_request`, `bad_json` | Something in the request is missing or wrong. The message says what. |
| 401 | `unauthorized` | No key, a wrong key, or a revoked key. |
| 401 | `expired` | The key expired. Make a new one. |
| 403 | `forbidden` | The key doesn’t have the permission this needs. |
| 403 | `wrong_bot` | The key is for another bot’s API. |
| 403 | `blocked` | The bot can’t be used on this server. |
| 404 | `not_staff`, `not_found` | That user isn’t on the staff, or the endpoint doesn’t exist. |
| 409 | `not_active` | That member was removed from the staff. |
| 429 | `rate_limited`, `daily_limit` | Too many requests, or the day’s points are used up. |

## API Usage

**Developers → API Usage** shows the last 14 days: requests per day, errors, requests that were slowed down, each
key’s use and points moved, and which endpoints are called most. Making and revoking keys also shows in your server’s
**Activity**.
