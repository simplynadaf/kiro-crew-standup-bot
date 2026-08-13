# Daily Standup Bot — Kiro Crew App

> 5 files. 5 minutes. A production-ready AI app on [Kiro Crew](https://github.com/kirodotdev/KiroCrew).

An AI-powered standup generator that reads your git commits every morning and produces formatted standup notes — so you never have to write "worked on X" again.

## What It Does

| Component | Description |
|-----------|-------------|
| **Agent** | Reads git commits from the last 24 hours, groups by feature area |
| **Skill** | Teaches the agent the standup format (What I Did / Blocked / Next) |
| **Cron** | Runs every weekday at 9 AM automatically |
| **Dashboard** | Shows standup history, stats, and today's summary |

## Quick Start

```bash
# Prerequisites: Kiro Crew running
# curl -fsSL https://download.crew.kiro.dev/cli.sh | sh
# kirocrew gateway

# Clone this repo
git clone https://github.com/simplynadaf/kiro-crew-standup-bot.git
cd kiro-crew-standup-bot

# Build the dashboard UI
cd ui && npm install && npm run build && cd ..

# Install + Enable
TOKEN=$(kirocrew token | grep -oP 'token=\K[^&]+')
curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"source": "."}'
curl -s -X POST "http://localhost:5476/api/apps/standup-bot/enable?token=$TOKEN"
```

Open your dashboard → "Standups" is now in the sidebar.

## Manual Trigger

In any Kiro Crew chat session:

```
Use the standup-agent to generate today's standup from ~/projects/my-repo.
Analyze every commit, group by feature area.
```

## App Structure

```
standup-bot/
├── app.json                    ← Manifest (identity + resources)
├── agents/
│   └── standup-agent.json      ← Agent definition (8 lines)
├── skills/
│   └── standup-format/
│       └── SKILL.md            ← Standup formatting rules
├── ui/
│   ├── package.json
│   ├── vite.config.ts
│   └── src/App.tsx             ← Dashboard page (React)
└── README.md
```

## Example Output

```
## What I Did

Payment Processing:
• Implemented rate limiting middleware for /api/payments (100 req/min)
• Fixed currency conversion rounding bug
• Added retry logic for failed Stripe webhook deliveries

API & Docs:
• Updated OpenAPI spec with new error codes (429, 503, 504)
• Added multi-currency checkout validation

## What's Blocked
• PCI compliance review — waiting on AppSec team (2 days)

## What's Next
• Subscription billing with usage-based metering
• Payment analytics dashboard
```

## Publishing to the App Store

Once your app works locally, publish it:

```json
// PR to the Kiro Crew app-registry:
{
  "name": "standup-bot",
  "gitUrl": "https://github.com/simplynadaf/kiro-crew-standup-bot",
  "branch": "main"
}
```

After merge, any Crew user can install with one click from Explore.

## Related

- [Kiro Crew](https://github.com/kirodotdev/KiroCrew) — The open-source AI agent orchestrator
- [Build Your First App](https://kiro.dev/docs/crew/apps/build-first-app/) — Official docs
- [Article: I Built a Kiro Crew App in 5 Minutes](https://dev.to/sarvar_04/i-built-a-custom-kiro-crew-app-in-5-minutes-the-app-kit-nobodys-talking-about) — Full walkthrough

## License

MIT
