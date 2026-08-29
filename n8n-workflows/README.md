# Agentix × n8n Workflows

This directory contains four production-ready n8n workflows for Agentix.

## Prerequisites

1. **n8n instance** — self-hosted (Docker / npm) or n8n.cloud
2. **Agentix deployed** — running on a public URL (e.g. `https://app.example.com`)
3. **Slack webhook** (optional but recommended) — for alerts
4. **Email SMTP** (optional) — for digest email

## Required n8n Workflow Variables

Set these in **Settings → Variables** in n8n:

| Variable | Description | Example |
|----------|-------------|---------|
| `AGENTIX_BASE_URL` | Public Agentix URL | `https://app.example.com` |
| `AGENTIX_EMAIL` | Dev user email (from `.env` `DEV_USER_EMAIL`) | `engineer@acme.com` |
| `AGENTIX_PASSWORD` | Dev user password (from `.env` `DEV_USER_PASSWORD`) | `agentrix-dev` |
| `SLACK_WEBHOOK_URL` | Slack incoming webhook | `https://hooks.slack.com/services/T.../B.../XXX` |
| `REPORT_EMAIL` | Email recipient for digest | `ops@example.com` |

> **Security**: n8n variables are encrypted at rest. Don't hardcode credentials in workflows.

## Workflows

### 1. Agent Trace Ingest + Auto-Alert (`01-agent-trace-ingest-alert.json`)

**Schedule:** Every 5 minutes
**Purpose:** Pull agent telemetry, ingest to Agentix, auto-alert on incidents

- Reads traces from a sample source (replace `Build Trace Payload` with your LangSmith / Langfuse / Phoenix connector)
- POSTs to `/api/ingest`
- If status === `INCIDENT`: sends critical Slack alert + auto-triggers replay
- If status === `WARNING`: sends warning Slack alert

**To customize the data source**, replace the `Build Trace Payload` Code node with:
- HTTP Request to LangSmith API
- HTTP Request to Langfuse traces endpoint
- Postgres query to your agent log table
- Or read from a webhook your agent framework posts to

### 2. Daily Digest Report (`02-daily-digest-report.json`)

**Schedule:** Every day at 9:00 AM
**Purpose:** Send daily stats summary to Slack + email

- Fetches `/api/overview/stats`, `/api/incidents`, `/api/traces?status=INCIDENT`, `/api/releases`, `/api/regression-tests`
- Aggregates key metrics
- Sends formatted digest to Slack + email

**To enable email**, set up SMTP credentials in n8n (Settings → Credentials → SMTP).

### 3. Auto-Approve Low-Risk Releases (`03-auto-approve-releases.json`)

**Schedule:** Weekday mornings at 10:00 AM
**Purpose:** Auto-approve releases meeting quality + safety thresholds

- Fetches pending releases
- **Auto-approves** if quality score ≥ 95% AND safety score ≥ 99%
- **Flags for manual review** otherwise
- Posts to Slack with approve/reject action buttons

**⚠️ Adjust thresholds** in the `Risk Filter` If node to match your risk appetite. Default is conservative.

**⚠️ Requires ADMIN role**: the credentials user must be ADMIN (set `DEV_USER_ROLE=ADMIN` in `.env`).

### 4. Database Seed — Admin Reset (`04-database-seed.json`)

**Triggers:** Weekly (Sunday 2 AM) + Manual button
**Purpose:** Reset database to known demo state

- Authenticates as ADMIN
- POSTs `{ "confirm": "SEED_DATABASE" }` to `/api/seed`
- Reports success/failure to Slack

**⚠️ DESTRUCTIVE**: This DELETES all database records. Use only in dev/staging. In production, remove the weekly schedule trigger and only use the manual trigger behind additional approval (e.g. Slack button confirmation).

## Importing Workflows

1. Open n8n
2. Go to **Workflows → Import from File**
3. Select each `.json` file
4. Configure credentials in each node (HTTP Request nodes need the Agentix session cookie handled by `Authenticate` nodes)
5. Set workflow variables
6. Activate each workflow

## Security Notes

1. **Session cookies**: The `Authenticate` nodes use `responseFormat: cookie` to capture NextAuth's HttpOnly session cookie. n8n reuses this cookie for all subsequent HTTP Request calls in the same execution.
2. **Session lifetime**: NextAuth JWT expires in 8h. If a workflow runs less often, the next run re-authenticates automatically.
3. **CSRF**: NextAuth's CSRF token is fetched in the same workflow; it's required for credential sign-in.
4. **API rate limits**: `/api/ingest` allows 30 req/min/IP. Workflows respect this since they run as scheduled, not bursts.
5. **Admin endpoints**: Workflows 3 & 4 use the dev user which has `DEV_USER_ROLE=ADMIN`. In production, use a dedicated service account with the lowest necessary role.

## Local Development Setup

```bash
# 1. Expose local dev server with a tunnel (ngrok / Cloudflare Tunnel)
npx ngrok http 3000

# 2. Update NEXTAUTH_URL in .env to the ngrok URL
NEXTAUTH_URL=https://abc123.ngrok.io

# 3. Set AGENTIX_BASE_URL in n8n variables
# AGENTIX_BASE_URL=https://abc123.ngrok.io

# 4. Trigger workflows in n8n — they'll hit your local Agentix
```

## Testing

Each workflow can be tested via **Execute Workflow** button in n8n (manual run). To test the full chain end-to-end:

```bash
# In Agentix terminal
npm run dev

# In n8n
# Open workflow → click "Execute Workflow" → check execution log
```

The Slack alerts will appear in your configured channel immediately.
