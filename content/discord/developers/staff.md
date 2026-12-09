---
title: Robtic Staff API
description: Every Robtic Staff endpoint — staff list, points, history, giving points and the leaderboard.
---

**Note**: The Developers API is coming soon. These endpoints open with it.

Base address: `https://robtic.org/discord/api/staff/v1` — send `Authorization: Bearer rbt_…` with every request.
Make the key first: [Developers API](/discord/developers/api).

User ids are Discord ids, sent as text.

| Method | Endpoint | Permission | Answers |
|---|---|---|---|
| GET | `/me` | — | The key’s server, bot, permissions and limits. |
| GET | `/staff` | `staff:read` | Every staff member. |
| GET | `/staff/{userId}` | `staff:read` | One staff member. |
| GET | `/points/{userId}` | `points:read` | Balance, today, this week, this month and break points. |
| GET | `/points/{userId}/history?limit=25` | `points:read` | Latest changes, up to 100. |
| POST | `/points/{userId}` | `points:write` | Gives or takes points. |
| GET | `/leaderboard?period=week&limit=10` | `points:read` | Top staff for `day`, `week`, `month` or `all`, up to 100. |

## Staff list

```bash
curl https://robtic.org/discord/api/staff/v1/staff -H "Authorization: Bearer rbt_your_key"
```

```json
{ "staff": [ { "userId": "695223884735050001", "status": "ACTIVE", "level": 3, "points": 1240, "joinedAt": "2026-03-02T18:10:00.000Z" } ] }
```

`status` is `ACTIVE`, `BREAK` or `FIRED`. `level` is the member’s rank on your staff ladder (0 is the lowest).

## Points

```bash
curl https://robtic.org/discord/api/staff/v1/points/695223884735050001 -H "Authorization: Bearer rbt_your_key"
```

```json
{ "userId": "695223884735050001", "status": "ACTIVE", "points": 1240, "daily": 15, "weekly": 90, "monthly": 310, "breakPoints": 0 }
```

## Give or take points

```bash
curl -X POST https://robtic.org/discord/api/staff/v1/points/695223884735050001 \
  -H "Authorization: Bearer rbt_your_key" \
  -H "Content-Type: application/json" \
  -d '{ "amount": 5, "reason": "Won the weekly event", "idempotencyKey": "event-42" }'
```

| Field | |
|---|---|
| `amount` | A whole number, not 0. Negative takes points. Up to 10,000 either way. |
| `reason` | Required, up to 500 characters. It shows in the member’s history, followed by “(API: *your key’s name*)”. |
| `idempotencyKey` | Optional, up to 100 characters. Send the same one again (a retry after a timeout) and the points are added only once. |

```json
{ "userId": "695223884735050001", "applied": true, "onBreak": false, "points": 1245, "breakPoints": 0 }
```

- `applied` is `false` when that `idempotencyKey` was already used: nothing changed.
- Staff **on break** get break points instead (`onBreak: true`); they never count toward the real balance.
- Members who were removed from the staff can’t get points (`409 not_active`).

## History

```json
{ "history": [ { "amount": 5, "reason": "Won the weekly event (API: Events bot)", "type": "OTHER", "createdAt": "2026-12-09T20:14:03.000Z", "onBreak": false } ] }
```

## Leaderboard

```json
{ "period": "week", "leaderboard": [ { "rank": 1, "userId": "695223884735050001", "points": 90 } ] }
```
