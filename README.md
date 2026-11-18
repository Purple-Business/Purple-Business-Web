# Purple Business

An AI-powered growth platform designed for small businesses (cafes, salons, boutiques, gyms, and local services). Purple Business helps owners manage their Google Business Profile, run automated Google and Meta ads, collect and reply to Google reviews with AI, and capture waitlist leads.

Built with a Birdeye-inspired aesthetic featuring clean neutral tones, Gilroy typography, smooth animations, interactive ROI calculators, and 3D book readers.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Prerequisites](#prerequisites)
- [Quick Start Guide](#quick-start-guide)
  - [1. Backend Setup (FastAPI)](#1-backend-setup-fastapi)
  - [2. Frontend Setup (React)](#2-frontend-setup-react)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Key Pages and Routes](#key-pages-and-routes)
- [Troubleshooting and FAQs](#troubleshooting-and-faqs)
- [License](#license)

---

## Features

- **Interactive Landing Canvas**:
  - **Hero Section**: Two-column responsive hero with live waitlist counter and real-time business URL slug preview (`purplebusiness.in/<your-business>`).
  - **Video Ads Collage**: Masonry showcase of high-converting vertical and widescreen video ads.
  - **Interactive Bento Grid**: Visual mocks of customer journeys, automated review replies, and ad performance.
  - **Growth and ROI Calculator**: Dynamic scenario sliders with multiplier presets (3x) to project revenue and customer returns.
  - **Lead Capture Forms**: Instant validation for Email and WhatsApp contacts, saving leads directly to MongoDB.
- **Interactive Book Reader (`/books`)**:
  - Built-in 3D book covers, chapter navigation, progress tracking, and reader layout for business guides.
- **Smooth UX and Motion**:
  - Parallax and scroll reveals powered by **Framer Motion**.
  - Inertial smooth-scrolling powered by **Lenis**.

---

## Tech Stack

### Frontend
- **Framework**: React 19 (via Create React App and CRACO)
- **Styling**: Tailwind CSS, PostCSS, Lucide React Icons
- **Animation and Interaction**: Framer Motion, Lenis Smooth Scroll
- **State and Data Fetching**: TanStack React Query, Axios, Sonner Toasts
- **UI Components**: Radix UI Primitives (Shadcn style)

### Backend
- **Framework**: FastAPI (Python 3.12+)
- **Server**: Uvicorn (ASGI)
- **Database**: MongoDB (via Motor async driver and PyMongo)
- **Validation**: Pydantic v2 and Email Validator
- **Testing**: Pytest

---

## Project Architecture

```
Purple-Business-Web/
├── backend/
│   ├── tests/                  # Pytest API test suite
│   ├── .env                    # Backend environment config (git-ignored)
│   ├── pytest.ini              # Pytest configuration
│   ├── requirements.txt        # Python backend dependencies
│   └── server.py               # FastAPI application and MongoDB models
├── frontend/
│   ├── public/                 # Static assets, logos, fonts, demo videos
│   ├── src/
│   │   ├── components/
│   │   │   ├── books/          # 3D Book reader and index components
│   │   │   ├── site/           # Landing page sections (Hero, Nav, Compare, etc.)
│   │   │   └── ui/             # Radix UI components (Dialog, Buttons, Forms)
│   │   ├── data/               # Static datasets and book content
│   │   ├── fonts/              # Gilroy custom fonts
│   │   ├── App.js              # Routing and Lenis setup
│   │   ├── index.css           # Global typography and design tokens
│   │   └── index.js            # React root and QueryClient provider
│   ├── .env                    # Frontend environment config (git-ignored)
│   ├── craco.config.js         # CRACO build and dev-server overrides
│   ├── package.json            # Frontend dependencies and scripts
│   └── tailwind.config.js      # Custom theme colors and borderRadius
├── memory/                     # PRD and product design specs
├── .gitignore                  # Root Git ignore rules
└── README.md                   # Project documentation
```

---

## Prerequisites

Before running the project, ensure you have the following installed:

- **Node.js**: `v18.0.0+` or `v24.x` / `v26.x LTS` ([Download Node.js](https://nodejs.org/))
- **npm**: `v10.x` or higher
- **Python**: `3.10` or higher (Python `3.12` recommended) ([Download Python](https://www.python.org/))
- **MongoDB**: Local MongoDB instance running on port `27017` or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster URL.

---

## Quick Start Guide

Open two separate terminal windows (one for Backend, one for Frontend).

### 1. Backend Setup (FastAPI)

1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file in the `backend/` directory:
   ```env
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=purple_business
   ADMIN_KEY=your_secret_admin_key
   CORS_ORIGINS=http://localhost:3000
   ```

5. Start the backend development server:
   ```bash
   uvicorn server:app --reload --port 8000
   ```
   - API is live at: `http://localhost:8000/api/`
   - Interactive Swagger API docs: `http://localhost:8000/docs`

---

### 2. Frontend Setup (React)

1. Open a second terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Create a `.env` file in the `frontend/` directory:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8000
   ```

3. Install frontend dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

4. Start the frontend development server:
   ```bash
   npm start
   ```

5. Open your browser:
   [http://localhost:3000](http://localhost:3000)

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Default |
|---|---|---|
| `MONGO_URL` | MongoDB connection string (Local or Atlas) | `mongodb://localhost:27017` |
| `DB_NAME` | MongoDB database name | `purple_business` |
| `ADMIN_KEY` | Secret token to access lead lists | `your_secret_admin_key` |
| `CORS_ORIGINS` | Allowed origins separated by comma | `http://localhost:3000` |

### Frontend (`frontend/.env`)
| Variable | Description | Default |
|---|---|---|
| `REACT_APP_BACKEND_URL` | Base URL of the FastAPI backend server | `http://localhost:8000` |

---

## API Reference

Base URL: `http://localhost:8000/api`

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/` | API status and root greeting | No |
| `GET` | `/leads/count` | Returns total number of registered waitlist leads | No |
| `POST` | `/leads` | Submits a new business lead (email or WhatsApp) | No |
| `GET` | `/leads?key=<ADMIN_KEY>` | Returns up to 500 recent leads | Yes (Query: `key`) |

#### Example Lead Submission Payload:
```json
POST /api/leads
Content-Type: application/json

{
  "business_name": "Artisan Coffee Roasters",
  "contact": "+919876543210"
}
```

#### Response:
```json
{
  "ok": true,
  "slug": "artisan-coffee-roasters",
  "preview_url": "purplebusiness.in/artisan-coffee-roasters"
}
```

---

## Key Pages and Routes

- **`/`**: Full landing page containing Hero, Features, Video Showcase, Bento Grid, Calculator, Pricing, Founders, and Lead capture.
- **`/books`**: Collection of business and growth guides.
- **`/books/:slug`**: Interactive reader with progress bar, table of contents, and distraction-free layout.

---

## Troubleshooting and FAQs

### 1. `npm : The term 'npm' is not recognized` (Windows)
If you recently installed or updated Node.js, your current terminal may not have refreshed its `PATH`.
- **Fix**: Close the terminal and open a new PowerShell window, or run:
  ```powershell
  $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
  ```

### 2. Peer Dependency Conflicts during `npm install`
React 19 uses newer package versions that may trigger strict peer dependency warnings.
- **Fix**: Always install with:
  ```bash
  npm install --legacy-peer-deps
  ```

### 3. MongoDB Connection Errors
If the backend starts but lead submissions fail, ensure MongoDB is active:
- For local MongoDB: check that the MongoDB Windows service is running.
- For MongoDB Atlas: paste your cloud connection string into `backend/.env` (`MONGO_URL=mongodb+srv://...`).

---

## License

This project is proprietary and built for Purple Business. All rights reserved.
