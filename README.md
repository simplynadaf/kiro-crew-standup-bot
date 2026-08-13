<![CDATA[<div align="center">

# 🤖 Daily Standup Bot

### A Kiro Crew App That Writes Your Standups For You

[![Kiro Crew](https://img.shields.io/badge/Kiro_Crew-App_Kit-6366f1?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJ3aGl0ZSI+PHBhdGggZD0iTTEyIDJMMyA3djEwbDkgNSA5LTVWN2wtOS01eiIvPjwvc3ZnPg==)](https://github.com/kirodotdev/KiroCrew)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![5 Files](https://img.shields.io/badge/5_Files-5_Minutes-10b981?style=for-the-badge)]()
[![Open Source](https://img.shields.io/badge/Open_Source-Apache_2.0-ff6b6b?style=for-the-badge)](https://github.com/kirodotdev/KiroCrew)

<br />

**5 files. 5 minutes. Never write "worked on X" again.**

An AI agent that reads your git commits every morning and generates formatted standup notes — installed with one command on [Kiro Crew](https://github.com/kirodotdev/KiroCrew).

[📺 Watch the Demo](https://youtu.be/-TkMTNAKcAY) · [🚀 Quick Start](#-quick-start) · [📦 App Structure](#-app-structure) · [📝 Article](https://dev.to/sarvar_04/i-built-a-custom-kiro-crew-app-in-5-minutes-the-app-kit-nobodys-talking-about)

</div>

---

## ✨ Features

| Component | What It Does |
|:---------:|:-------------|
| 🤖 **Agent** | Reads git commits from the last 24 hours, groups by feature area |
| 📚 **Skill** | Teaches the agent the standup format (What I Did / Blocked / Next) |
| ⏰ **Cron** | Runs every weekday at 9 AM automatically |
| 📊 **Dashboard** | Shows standup history, stats, and today's summary in the sidebar |

---

## 🎬 Demo

<div align="center">

[![Watch the Demo](https://img.youtube.com/vi/-TkMTNAKcAY/maxresdefault.jpg)](https://youtu.be/-TkMTNAKcAY)

*Agent analyzes 11 commits → generates standup in 9 seconds → dashboard updates live*

</div>

---

## 🚀 Quick Start

```bash
# Prerequisites: Kiro Crew running
curl -fsSL https://download.crew.kiro.dev/cli.sh | sh
kirocrew gateway

# Clone this repo
git clone https://github.com/simplynadaf/kiro-crew-standup-bot.git
cd kiro-crew-standup-bot

# Build the dashboard UI
cd ui && npm install && npm run build && cd ..

# Install + Enable (one command each)
TOKEN=$(kirocrew token | grep -oP 'token=\K[^&]+')

curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"source": "."}'

curl -s -X POST "http://localhost:5476/api/apps/standup-bot/enable?token=$TOKEN"
```

Open your dashboard → **"Standups"** is now in the sidebar. Done.

---

## 💬 Manual Trigger

In any Kiro Crew chat session:

```
Use the standup-agent to generate today's standup from ~/projects/payment-api.
Analyze every commit individually, group by feature area.
```

---

## 📋 Example Output

```markdown
## What I Did

Payment Processing:
• Implemented rate limiting middleware for /api/payments (100 req/min per key)
• Fixed currency conversion rounding bug — was truncating before conversion
• Added retry logic for failed Stripe webhook deliveries (exponential backoff)

API & Documentation:
• Updated OpenAPI spec with new error codes (429, 503, 504)
• Added request validation for multi-currency checkout

Infrastructure:
• Configured DynamoDB TTL for expired payment sessions (7-day retention)
• Added CloudWatch alarms for payment failure rate > 5%

## What's Blocked
• PCI compliance security review — waiting on AppSec team (2 days)
• Stripe Connect onboarding — blocked on legal approval

## What's Next
• Implement subscription billing with usage-based metering
• Add payment analytics dashboard (revenue, failure rates, top merchants)
```

---

## 📦 App Structure

```
standup-bot/
├── app.json                    ← Manifest (identity + resources)
├── agents/
│   └── standup-agent.json      ← Agent definition (8 lines of JSON)
├── skills/
│   └── standup-format/
│       └── SKILL.md            ← Standup formatting rules (markdown)
├── ui/
│   ├── package.json
│   ├── vite.config.ts
│   └── src/App.tsx             ← Dashboard page (React)
└── README.md
```

---

## 🏪 Publishing to the App Store

Once your app works locally, publish to the Kiro Crew registry:

```json
{
  "name": "standup-bot",
  "gitUrl": "https://github.com/simplynadaf/kiro-crew-standup-bot",
  "branch": "main"
}
```

PR this to the app registry → merged → any Crew user installs with one click from **Explore**.

---

## 🛠️ Customize

| Want to change... | Edit this file |
|:------------------|:---------------|
| Agent behavior/prompt | `agents/standup-agent.json` |
| Output format rules | `skills/standup-format/SKILL.md` |
| Schedule (time/days) | `app.json` → `crons[0].cron_expr` |
| Dashboard UI | `ui/src/App.tsx` |
| Scanned directories | `app.json` → `crons[0].message` |

---

## 🔗 Related

- [Kiro Crew](https://github.com/kirodotdev/KiroCrew) — The open-source AI agent orchestrator
- [Build Your First App](https://kiro.dev/docs/crew/apps/build-first-app/) — Official App Kit docs
- [Full Article](https://dev.to/sarvar_04/i-built-a-custom-kiro-crew-app-in-5-minutes-the-app-kit-nobodys-talking-about) — Step-by-step walkthrough with video
- [YouTube Demo](https://youtu.be/-TkMTNAKcAY) — 5-minute video walkthrough

---

## 📄 License

MIT — use it, modify it, publish your own version.

---

<div align="center">

### Built by

**Sarvar Nadaf** — Cloud Architect @ Big 4 | 7x AWS Certified | 200+ Articles

[![Portfolio](https://img.shields.io/badge/Portfolio-sarvarnadaf.com-000?style=flat-square&logo=vercel)](https://sarvarnadaf.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sarvar04-0A66C2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/sarvar04/)
[![Dev.to](https://img.shields.io/badge/Dev.to-sarvar__04-0A0A0A?style=flat-square&logo=devdotto)](https://dev.to/sarvar_04)
[![YouTube](https://img.shields.io/badge/YouTube-Tech_with_Sarvar-FF0000?style=flat-square&logo=youtube)](https://www.youtube.com/@TechwithSarvar)
[![X](https://img.shields.io/badge/X-@SarvarN__04-000?style=flat-square&logo=x)](https://x.com/SarvarN_04)
[![AWS](https://img.shields.io/badge/AWS_Builder-sarvar-FF9900?style=flat-square&logo=amazonaws)](https://builder.aws.com/community/@sarvar)
[![Email](https://img.shields.io/badge/Email-simplynadaf@gmail.com-EA4335?style=flat-square&logo=gmail)](mailto:simplynadaf@gmail.com)

---

⭐ **Star this repo** if you found it useful — it helps others discover it!

</div>
]]>