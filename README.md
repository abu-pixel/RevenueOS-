# RevenueOS — Turnkey Agency & Commerce Operating System

**RevenueOS** is a full-stack, installable Progressive Web App (Web, Android 9+, and iOS Safari) and turnkey digital product workbench. It packages **97 operational, marketing, automation, AI, CRM, e-commerce, and publishing capabilities** into interactive workflows, live AI generation endpoints, a lead-scoring CRM, an e-commerce review simulator, and instant `.epub`, `.json`, `.py`, `.csv`, and white-label `.zip` exports.

---

## Key Modules & Capabilities

1. **01. Workflows & DevOps Studio (`src/components/WorkflowStudio.tsx`)**
   - Ready-to-deploy blueprints for **n8n**, **Make.com**, **Zapier**, and **Python**.
   - Covers **API Integration**, **Instagram API**, **Data Extraction**, **Supabase**, **WhatsApp**, **Jotform Workflow & Automation**, **HubSpot**, **HighLevel**, **QuickBooks Online**, **SAP**, **Server Setup**, **Deployment Automation**, and **DevOps**.
   - Includes step-by-step payload simulation and one-click `.json` and `.py` downloads.

2. **02. AI Agents & LLM Integration Studio (`src/components/AiAgentsStudio.tsx`)**
   - Configures specifications for **ChatGPT API**, **Claude API**, **AgentCore**, **Amazon Bedrock**, **AI Chatbot**, and **AI Agents**.
   - Connects to the server-side Gemini endpoint (`POST /api/ai/generate` using `gemini-4-hydrogen`) to generate system prompts, CRM webhook schemas, and qualification dialogues.

3. **03. CRM, Lead Scoring & Outbound Sales Engine (`src/components/CrmSalesEngine.tsx`)**
   - Interactive lead-scoring CRM persisted in `localStorage` with adjustable weighting sliders (Budget Fit, Engagement, Urgency).
   - Supports pipeline stage management, CSV export, and AI-drafted **Cold Email**, **Cold Calling**, **Telemarketing**, **Appointment Setting**, and **High-Ticket Closing** playbooks.

4. **04. E-Commerce, Product Reviews & Growth Hub (`src/components/CommerceReviewsHub.tsx`)**
   - Supports **Shopify**, **Shopify Apps**, **WooCommerce**, **WordPress**, **Google Review**, **Post-purchase automation**, **Review conversion optimization**, and **Reputation Management**.
   - Includes an interactive review-lift calculator, downloadable Schema.org `AggregateRating` HTML widget, and **Facebook Business Manager**, **Instagram Marketing Automation**, and **SEO** strategy generator.

5. **05. Ebook Design, EPUB Studio & Financial Operations (`src/components/EbookTrainingStudio.tsx`)**
   - Turnkey vertical training kits for **Fashion & Beauty**, **Health & Wellness**, and **Personal Development training modules** with **Canva** layout specs.
   - Generates genuine standards-compliant **EPUB 3.0** (`.epub`) files client-side via `JSZip`, alongside a **Financial Management** and **Partnership Development** revenue calculator.

6. **Searchable Capability Index & White-Label Exporter (`src/components/SkillMatrixSection.tsx`, `src/components/ExportKitModal.tsx`)**
   - Search and filter all 97 capabilities and jump directly to the interactive module that implements each skill.
   - Export a branded white-label `.zip` kit containing workflow JSONs, Python workers, AI agent configs, sales playbooks, and the full capability manifest.

---

## Cross-Platform Support (Web, Android 9+, iOS)

RevenueOS is built with `vite-plugin-pwa` and transpiled to `es2019` / `chrome70` / `safari13` targets:

- **Desktop Web**: Chrome, Edge, Firefox, Safari.
- **Android 9+ (Chrome / Edge / Samsung Internet)**: Native `beforeinstallprompt` install flow, `192x192` + `512x512` `any` icons, and padded `512x512` `maskable` icon.
- **iOS & iPadOS Safari**: `apple-mobile-web-app-capable` metadata, `180x180` PNG `apple-touch-icon.png`, `viewport-fit=cover` safe-area padding, and guided **Share -> Add to Home Screen** modal.
- **Offline Resilience**: Workbox service worker precaches app assets and displays an offline status indicator when disconnected while keeping `localStorage` CRM and exporters functional.

---

## Prerequisites

- **Node.js**: `v22.18+` (required for running `server.ts` directly with `node server.ts` in production; tested on `v22.23.5`)
- **npm**: `v10+`
- **Gemini API Key**: Required for live AI generation routes (`POST /api/ai/generate`)

---

## Environment Variables

Copy `.env.example` to `.env` before running locally:

```bash
cp .env.example .env
```

| Variable | Required | Description |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Yes (for AI endpoints) | Google Gemini API key read server-side by `server.ts`. Never exposed to the browser. |
| `APP_URL` | Optional | Public base URL where the app is hosted. |
| `PORT` | Optional | HTTP port for production server (`server.ts` defaults to `3000`). |
| `NODE_ENV` | Optional | Set to `production` when running `npm start` against the compiled `dist/` bundle. |

---

## How to Run Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Development Mode (Express + Vite Middleware)

Starts the Express API server with Vite middleware on `http://localhost:3000`:

```bash
npm run dev
```

### 3. Type-Check & Build

Run TypeScript validation and build the production bundle (`dist/`):

```bash
npm run lint
npm run build
```

### 4. Production Mode

Serve the compiled `dist/` frontend and `/api/*` endpoints from Node:

```bash
NODE_ENV=production npm start
```

Verify the server is healthy:

```bash
curl http://localhost:3000/api/health
# {"ok":true,"service":"revenueos"}
```

---

## Deployment

### Option A: Docker (Cloud Run, Railway, Fly.io, Render, VPS)

A multi-stage `Dockerfile` and `.dockerignore` are included in the repository root.

```bash
# Build the container image
docker build -t revenueos .

# Run on port 3000 with your Gemini API key
docker run -d -p 3000:3000 -e GEMINI_API_KEY="your_api_key_here" --name revenueos revenueos
```

The container exposes port `3000` and includes a built-in `HEALTHCHECK` against `GET /api/health`.

### Option B: Direct Node Hosting

Set `GEMINI_API_KEY` and `NODE_ENV=production` in your host environment, then configure:

- **Build command**: `npm install && npm run build`
- **Start command**: `npm start`

---

## API Reference

### `GET /api/health`

Returns server readiness status.

```json
{
  "ok": true,
  "service": "revenueos"
}
```

### `POST /api/ai/generate`

Generates structured deliverables server-side via `@google/genai` (`gemini-4-hydrogen`).

**Request Body:**

```json
{
  "mode": "agent",
  "niche": "B2B Automation & SaaS",
  "providerTarget": "ChatGPT API + Webhook Tools",
  "objective": "Qualify inbound leads and book discovery calls into HighLevel.",
  "context": "Optional extra context"
}
```

Supported `mode` values: `"agent"`, `"outbound"`, `"ebook"`, `"commerce"`.

**Response (`200 OK`):**

```json
{
  "output": "...",
  "model": "gemini-4-hydrogen",
  "mode": "agent"
}
```

---

## Project Structure

```text
.
├── Dockerfile                  # Multi-stage Node 22 Alpine production image
├── .dockerignore               # Excludes node_modules, dist, .env from Docker context
├── .env.example                # Environment variable template
├── index.html                  # HTML entry point with PWA & iOS Safari meta tags
├── metadata.json               # Application metadata
├── package.json                # Scripts (dev, start, build, lint) and dependencies
├── server.ts                   # Express API server + Vite dev / static prod host
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + Tailwind v4 + VitePWA + asset copy config
├── public/                     # Static favicon, SVG mark, and PNG PWA/Apple icons
└── src/
    ├── App.tsx                 # Main layout, navigation, workbench tabs, and licensing
    ├── index.css               # Tailwind CSS import, typography, safe-area utilities
    ├── main.tsx                # React mount + PWA service worker registration
    ├── assets/images/          # Generated editorial studio & ebook cover visuals
    ├── components/
    │   ├── AiAgentsStudio.tsx
    │   ├── CommerceReviewsHub.tsx
    │   ├── CrmSalesEngine.tsx
    │   ├── EbookTrainingStudio.tsx
    │   ├── ExportKitModal.tsx
    │   ├── PWAInstallButton.tsx
    │   ├── SkillMatrixSection.tsx
    │   └── WorkflowStudio.tsx
    ├── data/
    │   └── skillsCatalog.ts    # Full 97-skill catalog, workflows, CRM & EPUB data
    ├── hooks/
    │   └── usePWAInstall.ts    # Android/Desktop install prompt, iOS & online hooks
    └── utils/
        └── exporters.ts        # EPUB 3.0 binary, JSON/Python/CSV & ZIP exporters
```
