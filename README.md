# Agentix - AI Agent Observability Platform

![Agentix](https://img.shields.io/badge/Agentix-2.0-3b82f6?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)

**Capture production AI agent failures. Explain root causes. Replay safely. Validate fixes.**

---

## Overview

**LoopBack AI** is a full-stack observability and debugging platform for autonomous AI agents in production. It provides end-to-end visibility from real-time telemetry capture to root-cause analysis, sandbox replay, regression testing, and release quality gating.

> "Your AI agent failed. Turn that failure into a test."

### Core Workflow
```
Detect ? Diagnose ? Replay ? Validate
```

---

## Features

| Feature | Description |
|---------|-------------|
| **Span Waterfall Observability** | Visualize multi-turn agent spans, LLM calls, and tool interactions on a high-precision timeline |
| **Automated Root-Cause AI** | AI-driven diagnostics analyze broken tool schemas and prompt leaks |
| **1-Click Replay Sandbox** | Reproduce exact agent failure states with state mocking |
| **Failure-to-Test Generator** | Convert production failures into automated regression test cases |
| **Release Quality Guard** | Gate agent deployments with quality and safety scores |
| **Fix Lab Evaluation** | Side-by-side experiment matrix comparing candidate prompt patches |
| **Audit Log** | Chronological audit trail of all user actions and system changes |
| **Zero-Latency SDK** | Non-blocking async telemetry for Python, LangChain, LlamaIndex, AutoGen |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5.5 |
| Styling | Tailwind CSS 3.4 |
| Charts | Recharts 2.12 |
| Animations | Framer Motion 11 |
| Data Fetching | SWR 2.2 |
| Database ORM | Prisma 5.18 |
| Database | PostgreSQL (in-memory store for demo mode) |
| Authentication | NextAuth.js 4 |
| Validation | Zod 3.23 |

---

## Project Structure

```
loopback-ai-web/
+-- prisma/schema.prisma           # Database schema
+-- src/
�   +-- app/
�   �   +-- page.tsx               # Marketing landing page
�   �   +-- layout.tsx             # Root layout + navigation
�   �   +-- globals.css            # Global styles + tokens
�   �   +-- login/                 # Authentication page
�   �   +-- product/               # Product features page
�   �   +-- demo/                  # Interactive demo page
�   �   +-- developers/            # Developer resources
�   �   +-- playbook/              # Incident response playbook
�   �   +-- security/              # Security & compliance
�   �   +-- status/                # System status page
�   �   +-- docs/sdk/python/       # Python SDK reference docs
�   �   +-- app/                   # Authenticated dashboard
�   �   �   +-- layout.tsx         # Sidebar + mobile nav
�   �   �   +-- overview/          # Executive dashboard + charts
�   �   �   +-- traces/            # Trace explorer + span waterfall
�   �   �   +-- incidents/         # Incident management
�   �   �   +-- replays/           # Sandbox replay management
�   �   �   +-- regression-cases/  # Regression test suite
�   �   �   +-- fix-lab/           # A/B candidate fix evaluation
�   �   �   +-- releases/          # Release quality guard
�   �   �   +-- audit-log/         # System audit trail
�   �   +-- api/
�   �       +-- auth/              # NextAuth handler
�   �       +-- ingest/            # SDK telemetry ingestion
�   �       +-- overview/stats/    # Dashboard KPI metrics
�   �       +-- traces/            # Trace CRUD
�   �       +-- incidents/         # Incident CRUD
�   �       +-- replays/           # Replay management
�   �       +-- regression-tests/  # Test suite runner
�   �       +-- releases/          # Release guard CRUD
�   �       +-- seed/              # Demo data seeding
�   +-- components/
�   �   +-- navigation.tsx         # Public nav bar
�   �   +-- kpi-card.tsx           # Animated KPI cards
�   �   +-- span-timeline.tsx      # Span waterfall visualization
�   �   +-- data-table.tsx         # Generic data table
�   �   +-- severity-badge.tsx     # SEV1/SEV2/SEV3 badges
�   �   +-- status-badge.tsx       # Status color badges
�   �   +-- code-block.tsx         # Syntax-highlighted code blocks
�   +-- lib/
�       +-- db.ts                  # Prisma client singleton
�       +-- store.ts               # In-memory data store + types
�       +-- utils.ts               # Utility helpers
+-- .env.example                   # Environment variable template
+-- tailwind.config.ts             # Tailwind design tokens
+-- package.json
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+
- (Optional) PostgreSQL for persistent data

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```

Edit `.env`:
```env
NEXTAUTH_SECRET="loopback-ai-super-secret-key-32chars-minimum"
NEXTAUTH_URL="http://localhost:3000"

# Optional: PostgreSQL for persistent storage
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/loopback_ai?schema=public"

# Optional: Google OAuth
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
```

### 3. (Optional) Set up PostgreSQL
```bash
npx prisma db push
npx prisma studio  # GUI for database
```

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

> **Demo Mode**: Works out-of-the-box with in-memory data. Click **"Seed Demo Data"** on the dashboard to populate with realistic AI agent failure scenarios.

---

## Application Pages

### Public Pages

| Route | Description |
|-------|-------------|
| `/` | Marketing landing page |
| `/product` | Product features |
| `/demo` | Interactive live demo |
| `/developers` | Developer resources |
| `/playbook` | Incident response playbook |
| `/security` | Security & compliance |
| `/status` | System health status |
| `/docs/sdk/python` | Python SDK reference |
| `/login` | Authentication |

### Dashboard (Authenticated `/app/*`)

| Route | Description |
|-------|-------------|
| `/app/overview` | Executive dashboard with KPI charts |
| `/app/traces` | Agent trace explorer with span waterfall |
| `/app/traces/[id]` | Individual trace detail |
| `/app/incidents` | Incident management |
| `/app/replays` | Sandbox replay management |
| `/app/regression-cases` | Regression test suite |
| `/app/fix-lab` | A/B fix evaluation matrix |
| `/app/releases` | Release quality guard |
| `/app/audit-log` | System audit trail |

---

## SDK & API

### Python SDK Quick Start

```bash
pip install loopback-ai
```

```python
from loopback import LoopBack, SpanType
import os

client = LoopBack(api_key=os.getenv("LOOPBACK_API_KEY"), environment="production")

@client.trace_agent(name="customer-support-agent")
def run_agent(user_query: str):
    with client.span("retrieve_docs", span_type=SpanType.RETRIEVAL) as span:
        docs = knowledge_base.search(user_query)
        span.set_output(str(docs))

    with client.span("gpt_4o_response", span_type=SpanType.LLM) as span:
        response = openai_client.chat(user_query, context=docs)
        span.set_metadata(model="gpt-4o", tokens=450)

    return response
```

### REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/ingest` | Ingest agent trace with span data |
| `GET` | `/api/overview/stats` | Dashboard KPI metrics |
| `GET` | `/api/traces` | List all traces |
| `GET` | `/api/traces/[id]` | Get trace + span details |
| `GET` | `/api/incidents` | List all incidents |
| `GET/POST` | `/api/replays` | List or trigger replays |
| `GET/POST` | `/api/regression-tests` | List or run test suite |
| `GET/POST` | `/api/releases` | List or submit release candidates |
| `POST` | `/api/seed` | Reset and reseed demo data |

### Ingest Payload

```json
{
  "agentName": "my-agent",
  "durationMs": 1450,
  "costUsd": 0.0095,
  "inputTokens": 850,
  "outputTokens": 210,
  "spans": [
    {
      "type": "llm",
      "name": "gpt-4o",
      "durationMs": 1200,
      "status": "ok",
      "model": "gpt-4o",
      "inputTokens": 850,
      "outputTokens": 210
    }
  ]
}
```

Span `type`: `llm | tool | retrieval | policy | error`
Span `status`: `ok | warning | error`

---

## Design System

| Token | Color | Usage |
|-------|-------|-------|
| `background` | `#0a0f18` | Page background |
| `surface` | `#121826` | Card backgrounds |
| `border` | `#2a354a` | Borders |
| `primary` | `#3b82f6` | Primary actions |
| `accent` | `#8b5cf6` | Accent elements |
| `danger` | `#ef4444` | Errors, SEV1 |
| `warning` | `#f59e0b` | Warnings, SEV2 |
| `success` | `#10b981` | Success, passing |

Typography: **Inter** (sans) + **JetBrains Mono** (code)

---

## Incident Playbook

| Severity | SLA | Response |
|----------|-----|----------|
| **SEV1** | < 15 minutes | Immediate kill-switch, rollback, emergency replay |
| **SEV2** | < 2 hours | Isolate trace, sandbox replay, generate regression test |
| **SEV3** | < 24 hours | Log warning, queue for weekly optimization review |

---

## Authentication

- **Credentials** provider (demo accepts any email/password)
- **Google OAuth** (configure `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET`)
- All `/app/*` routes protected by `src/middleware.ts` in production

---

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build production bundle
npm run start      # Start production server
npm run lint       # Run ESLint
npx prisma studio  # Open database GUI
npx prisma db push # Push schema to database
```

---

## License

MIT � 2026 LoopBack AI Inc.
