---
title: Robtic AI
description: Ask questions about your server in the dashboard or in Discord. In testing on a few servers.
---

**Robtic AI** answers questions about your server right in the Discord dashboard: how active it was, who your most
active members are, why a bot can't give a role, or how to set something up.

> **Note** Robtic AI is being tested on a few servers. Everywhere else, the page says **Coming soon**.

## Who can use it

The server's owner and members with the **Administrator** permission, on servers where Robtic AI is open.

## Where to find it

- **Robtic AI** in the server's sidebar: the full chat, with your past chats on the left.
- The round **✦ button** at the bottom right of every bot page: a small chat that knows which page you're on.

## What it can do

It **reads**, it doesn't change anything. It looks at:

- your server's numbers (messages, joins and leaves, voice time, tickets, raids);
- your channels, roles and which Robtic bots are in the server;
- each bot's settings (never tokens or keys);
- these docs.

When you ask it to change something, it explains how and links the page.

## Your settings

Press **⚙️** at the top right of the Robtic AI page:

| Setting | |
|---|---|
| **About you** | A little about you and your server, so answers fit. |
| **How should Robtic AI answer?** | e.g. "short answers, bullet points". |
| **Language** and **Answer length** | Auto follows the dashboard's language. |
| **Remember past chats** | Lets it keep short facts about your server. See and delete them under **Memory**. |
| **Chat bubble** | Show or hide the ✦ button on bot pages. |

These change how it answers, never what it can see or do.

## Limits

Each person has a daily and a weekly allowance, shown under the message box ("You've used 64% of today"). When it's
used up, it says when more is available. A chat remembers its last 30 messages word for word, and older ones as a
summary.

## In Discord

On servers where Robtic AI is open, it works in Discord too. **Robtic System** answers, in two ways. Set both up in **Robtic System → Robtic AI**.

### 🤖 Agent: for your staff

The agent reads your server the way Robtic AI does in the dashboard:

- numbers, channels, roles and bot settings;
- these docs.

It can't change anything. Anyone who can read the channel sees its answers, so use a staff channel.

| Setting | |
|---|---|
| **Agent channel** | Every message there is a question. Threads count for their channel. Messages that start with the command prefix stay commands. |
| **Prefix** | A message starting with this asks the agent anywhere, e.g. `?ask how do levels work`. It can't be the same as the command prefix. |
| **Answer when mentioned** | Mentioning @Robtic System asks the agent (except in the chatbot's channel). |
| **Who can ask** | The roles that can ask, e.g. your staff roles. Nobody can until you pick at least one. |
| **Server instructions** | Style and topic, e.g. "Answer about our Minecraft server." They can't change Robtic's rules. |

**There's no limit per person.** Everyone with an agent role shares the server's daily and weekly allowance, so a team of any size can use it. The **📊 Server: N% of today used** button under each answer shows how much is left.

### 🎭 Chatbot: for fun

The chatbot chats and jokes with your members, with the **name** and **personality** you give it, e.g. "a sarcastic gamer who loves memes". It **can't see anything** about your server: no numbers, members, channels or settings.

| Setting | |
|---|---|
| **Chatbot channel** | Every message there goes to the chatbot. Use a different channel from the agent's. |
| **Name** and **Personality** | How it introduces itself and talks. Robtic's safety rules always come first. |
| **Who can chat** | The roles that can chat. Pick your members role for everyone. |
| **Answers per member per day** | 20 by default (1–200), in any 24 hours. Each member can also send at most 3 in 10 minutes. |

### How a question goes

1. Robtic System replies **🤔 Thinking…**.
2. It edits that message into the answer, with two buttons:
   - the usage button: the server's share for the agent, or your own answers left for the chatbot;
   - **❓ FAQ**: opens Robtic Support.
3. Over a limit, you get one short line saying when you can ask again, then it stays quiet until then.

In Discord:

- An answer can never ping anyone (no @everyone, roles or members).
- Only robtic.org links stay clickable.
- It remembers only your last few messages in that channel, for 30 minutes.
- It never shows warnings or moderation history.

## Privacy

Robtic AI reads counts and settings, not what your members write (in Discord, only the question it's asked). Your chats are saved so you can come back to them,
and you can delete any chat at any time.
