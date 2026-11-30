# Purple Business Web

An AI-powered growth platform designed for small businesses (cafes, salons, boutiques, gyms, and local services). Purple Business combines a marketing site and waitlist flow with the Purple Business Dashboard (`/business`), an interactive 10-module onboarding questionnaire (`/questionnaire`), and a digital book reader (`/books`).

---

## Table of Contents

- [Clone and Branch Setup](#clone-and-branch-setup)
- [System Prerequisites](#system-prerequisites)
- [Quick Start](#quick-start)
  - [Option A: Frontend Only](#option-a-frontend-only)
  - [Option B: Full Stack (Frontend + FastAPI + MongoDB)](#option-b-full-stack-frontend--fastapi--mongodb)
- [Screens & Features](#screens--features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Key Pages and Routes](#key-pages-and-routes)
- [Testing & Verification](#testing--verification)
- [Troubleshooting](#troubleshooting)

---

## Clone and Branch Setup

Active web application work lives on the `Questionnaire` branch:

```bash
git clone -b Questionnaire https://github.com/Purple-Business/Purple-Business-Web.git
cd Purple-Business-Web
```

To update an existing checkout:

```bash
git fetch origin
git checkout Questionnaire
git pull origin Questionnaire
```

---

## System Prerequisites

1. **Node.js**: `v18.0.0+` (verified on `v26.x`)
2. **npm**: `v10.x+` (bundled with Node.js)
3. **Python** *(backend only)*: `3.10+` (`3.12` recommended)
4. **MongoDB** *(lead persistence only)*: Local instance on `localhost:27017` or MongoDB Atlas URI

---

## Quick Start

### Option A: Frontend Only

Landing pages, the Purple Business Dashboard (`/business`), Questionnaire (`/questionnaire`), and Books Reader (`/books`) all run without a database.

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

### Option B: Full Stack (Frontend + FastAPI + MongoDB)

#### Terminal 1: Backend (FastAPI)

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Create `backend/.env`:

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=purple_business
ADMIN_KEY=your_secret_admin_key
CORS_ORIGINS=http://localhost:3000
```

Start the API server:

```bash
uvicorn server:app --reload --port 8000
```

- API root: `http://localhost:8000/api/`
- Swagger docs: `http://localhost:8000/docs`

#### Terminal 2: Frontend (React)

Create `frontend/.env`:

```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

---

## Screens & Features

### Purple Business Dashboard (`/business`)

- **Business Showcase (`BusinessHeroShowcase`)**: Responsive brand dual-logo header and 3D storefront showcase with triggers for Brand Details.
- **Brand Details Modal (`BrandDetailsModal`)**: Overlay modal displaying Business Name, Logo, Brand Colors, Typography, and discovery platforms (Storefront, Website, Zomato, Swiggy, Justdial) without shifting underlying dashboard scroll layout.
- **Onboarding Progress (`BusinessOnboardingProgress`)**: Curved roadmap card with step statuses and navigation into `/questionnaire`.
- **Google Business Profile (`GoogleProfileCard`)**: Live profile card, ratings/reviews preview modal, hours modal, interactive optimization score checklist, and locally persisted AI auto-reply/auto-update demo toggles.
- **Purple Business Page (`PurpleBusinessPageCard`)**: Shareable page URL with clipboard copy, public page preview/editor demo dialogs, metrics, recommendation modals, and review QR standee modal.
- **What You Sell (`WhatYouSellSection`)**: Responsive product carousel with empty-state Questionnaire prompt and product detail modals.
- **Business Integrations (`BusinessIntegrationsSection`)**: Meta Business Suite workspace switcher alongside WhatsApp Business, Payments & QR Gateways, POS / Billing statistics, and Accounting & Tally setup dialogs.
- **Search & Analytics (`SearchAnalyticsSection`)**: Google Search Console 28-day impressions chart & top queries, plus Google Analytics 4 stream card with copyable measurement ID.
- **Responsive Dashboard Navigation (`BottomNavigation`)**: Sticky desktop top bar and mobile bottom pill dock across `Business`, `Customer`, `Plan`, `Ads`, and `Tools`.

### Questionnaire (`/questionnaire`)

A 10-module interactive business assessment (`Business Basics`, `Customers`, `Products & Services`, `Marketing & Sales`, `Goals & Metrics`, `Operations`, `Technology`, `Tools & Systems`, `People`, `Finance`) with sequential multi-step navigation, single/multi-select cards, and module completion badges.

---

## Tech Stack

- **Frontend**: React 19, CRACO, React Router DOM v7, Tailwind CSS 3.4, Radix UI Primitives, Framer Motion, Lenis Smooth Scroll, Lucide Icons, Sonner
- **Testing (Frontend)**: Jest + `jsdom` via `craco test`
- **Backend**: FastAPI, Uvicorn, Motor / PyMongo, Pydantic v2, Pytest

---

## Project Architecture

```text
Purple-Business-Web/
├── backend/
│   ├── tests/
│   │   └── test_leads_api.py
│   ├── pytest.ini
│   ├── requirements.txt
│   └── server.py
├── frontend/
│   ├── plugins/
│   │   └── health-check/
│   ├── public/
│   │   ├── assets/
│   │   │   ├── app/
│   │   │   │   ├── _references/legal/
│   │   │   │   ├── business/
│   │   │   │   │   ├── analytics/
│   │   │   │   │   ├── brand-details/
│   │   │   │   │   ├── catalog/
│   │   │   │   │   ├── google-profile/
│   │   │   │   │   ├── integrations/
│   │   │   │   │   ├── purple-page/
│   │   │   │   │   └── showcase/
│   │   │   │   └── questionnaire/
│   │   │   ├── books/
│   │   │   ├── brand/
│   │   │   └── site/
│   │   └── index.html
│   ├── src/
│   │   ├── __tests__/               # Jest + jsdom test suites
│   │   ├── components/
│   │   │   ├── books/               # 3D book component
│   │   │   ├── business/            # Feature-scoped dashboard modules (UI, data, modals)
│   │   │   ├── navigation/          # BottomNavigation & placeholder sections
│   │   │   ├── questionnaire/       # 10 assessment modules, shared step shells, dataset
│   │   │   ├── site/                # Marketing landing sections
│   │   │   └── ui/                  # Active Radix/shadcn primitives (accordion, dialog, slider, sonner, switch)
│   │   ├── data/                    # Book content dataset
│   │   ├── fonts/                   # Gilroy font files
│   │   ├── layouts/                 # Route layouts (DashboardLayout)
│   │   ├── lib/                     # Shared utilities (cn, clipboard, storage)
│   │   ├── pages/                   # Route-level page components
│   │   ├── App.js                   # Route definitions and Lenis setup
│   │   ├── index.css                # Global styles & Tailwind layers
│   │   ├── index.js                 # App entrypoint & QueryClientProvider
│   │   └── setupTests.js            # Jest jsdom environment setup
│   ├── craco.config.js
│   ├── jsconfig.json
│   ├── package.json
│   └── tailwind.config.js
├── memory/
│   └── PRD.md
└── README.md
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Default |
|---|---|---|
| `MONGO_URL` | MongoDB connection URI | `mongodb://localhost:27017` |
| `DB_NAME` | MongoDB database name | `purple_business` |
| `ADMIN_KEY` | Token protecting `GET /api/leads` | `your_secret_admin_key` |
| `CORS_ORIGINS` | Comma-separated allowed origins | `http://localhost:3000` |

### Frontend (`frontend/.env`)

| Variable | Description | Default |
|---|---|---|
| `REACT_APP_BACKEND_URL` | FastAPI backend base URL | `http://localhost:8000` |

---

## API Reference

- `GET /api/` — API health status message (`{"message": "Purple Business API"}`).
- `POST /api/leads` — Validates `business_name` and email/WhatsApp `contact`, generates a URL slug, and upserts the waitlist entry in MongoDB.
- `GET /api/leads/count` — Returns total stored lead count (`{"count": <int>}`).
- `GET /api/leads?key=<ADMIN_KEY>` — Lists leads sorted newest-first (returns `403` if key is missing or invalid).

---

## Key Pages and Routes

- `/` — Landing page, ROI calculator, creative showcase, and waitlist form
- `/business` — Purple Business Dashboard
- `/customer`, `/plan`, `/ads`, `/tools` — Dashboard tab placeholders sharing `DashboardLayout`
- `/questionnaire` — 10-module onboarding assessment wizard
- `/books` — Business book index
- `/books/:slug` — Chapter book reader with scroll progress indicator

---

## Testing & Verification

### Frontend Tests & Production Build

```bash
cd frontend
npm test -- --watchAll=false
npm run build
```

### Backend Tests

```bash
cd backend
pytest
```

---

## Troubleshooting

- **Peer dependency warnings during install**: Use `npm install --legacy-peer-deps`.
- **Missing `ajv/dist/compile/codegen`**: Run `npm run postinstall` inside `frontend/`.
- **Running without MongoDB**: Frontend routes (`/`, `/business`, `/questionnaire`, `/books`) work independently without MongoDB; only lead form submission requires MongoDB and the FastAPI server.
