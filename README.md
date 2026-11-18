# Purple Business

An AI-powered growth platform designed for small businesses (cafes, salons, boutiques, gyms, and local services). Purple Business helps owners manage their Google Business Profile, run automated Google and Meta ads, collect and reply to Google reviews with AI, capture waitlist leads, and assess their business structure using an interactive onboarding framework.

Built with a clean aesthetic featuring neutral tones, Gilroy typography, smooth animations, interactive ROI calculators, 3D book readers, and a mobile-to-web structural onboarding assessment wizard.

---

## Table of Contents

- [Clone and Branch Setup](#clone-and-branch-setup)
- [System Prerequisites](#system-prerequisites)
- [Quick Start: Run the Project in 3 Steps](#quick-start-run-the-project-in-3-steps)
  - [Option A: Frontend Only (Landing Page & Questionnaire)](#option-a-frontend-only-landing-page--questionnaire)
  - [Option B: Full Stack (Frontend + FastAPI Backend + MongoDB)](#option-b-full-stack-frontend--fastapi-backend--mongodb)
- [Questionnaire: 10-Module Structural Assessment](#questionnaire-10-module-structural-assessment)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Key Pages and Routes](#key-pages-and-routes)
- [Troubleshooting and Common Errors](#troubleshooting-and-common-errors)
- [License](#license)

---

## Clone and Branch Setup

The complete 10-module business assessment questionnaire and responsive UI enhancements are on the **`Questionnaire`** branch.

### 1. Clone the repository and checkout the `Questionnaire` branch directly:
```bash
git clone -b Questionnaire https://github.com/Purple-Business/Purple-Business-Web.git
cd Purple-Business-Web
```

### Or if you have already cloned the repository:
```bash
git fetch origin
git checkout Questionnaire
git pull origin Questionnaire
```

---

## System Prerequisites

Ensure you have the following installed on your machine before running:

1. **Node.js**: `v18.0.0+` or `v24.x` / `v26.x LTS` ([Download Node.js](https://nodejs.org/))
2. **npm**: `v10.x` or `v11.x` (comes bundled with Node.js)
3. **Python** (Required only for backend): `3.10` or higher (Python `3.12` recommended) ([Download Python](https://www.python.org/))
4. **MongoDB** (Required only for saving waitlist leads): Local MongoDB service on `localhost:27017` or a free [MongoDB Atlas](https://www.mongodb.com/atlas) connection URI.

---

## Quick Start: Run the Project in 3 Steps

### Option A: Frontend Only (Landing Page & Questionnaire)
*If you only want to view and test the website, the landing page, and the 10-module Questionnaire, you do not need Python or MongoDB.*

1. Open your terminal in the cloned root folder and enter `frontend`:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   > **Note**: The automated `postinstall` script will automatically configure compatibility between CRACO and AJV.

3. Start the React development server:
   ```bash
   npm start
   ```

4. Open your browser:
   - Landing Page: [http://localhost:3000/](http://localhost:3000/)
   - Questionnaire: [http://localhost:3000/questionnaire](http://localhost:3000/questionnaire)
   - Books Reader: [http://localhost:3000/books](http://localhost:3000/books)

---

### Option B: Full Stack (Frontend + FastAPI Backend + MongoDB)
*Use this option if you want to test the full stack with waitlist lead collection, database persistence, and API documentation.*

You will need **two terminal windows**:

#### Terminal 1: Backend (FastAPI)

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Create and activate a Python virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **Windows (Command Prompt)**:
     ```cmd
     python -m venv venv
     venv\Scripts\activate.bat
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

4. Create `backend/.env` (if not already present):
   ```env
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=purple_business
   ADMIN_KEY=your_secret_admin_key
   CORS_ORIGINS=http://localhost:3000
   ```

5. Start the FastAPI backend server:
   ```bash
   uvicorn server:app --reload --port 8000
   ```
   - Backend API status: `http://localhost:8000/api/`
   - Interactive Swagger API docs: `http://localhost:8000/docs`

#### Terminal 2: Frontend (React)

1. Open a new terminal window in the project root and navigate to `frontend`:
   ```bash
   cd frontend
   ```

2. Create `frontend/.env` (if not already present):
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8000
   ```

3. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

4. Start the frontend:
   ```bash
   npm start
   ```

5. Open your browser: [http://localhost:3000](http://localhost:3000)

---

## Questionnaire: 10-Module Structural Assessment

Located at `/questionnaire`, this framework converts the Figma mobile app onboarding design into an interactive, responsive web experience with a dual-mode device toggle (**Web Layout** vs **Mobile View 1:1**) and animated winding trail milestone roadmap.

Each module renders its steps strictly sequentially:

| Module | Steps | Description |
|---|---|---|
| **1. Business Basics** | 4 Steps | Business category selection, operational duration/stage, 140-char offering description, physical vs online presence |
| **2. Customers** | 4 Steps | Target buyer personas, customer age brackets, multi-select competitive edge reasons, repeat retention patterns |
| **3. Products & Services** | 4 Steps | Top 3 bestsellers with demand badges, price bracket & catalog breakdown, spend per order benchmark, profitable items |
| **4. Marketing & Sales** | 3 Steps | Past advertising performance ROI, paid advertising experience, multi-select discovery channels (Social, SEO, Ads) |
| **5. Goals & Metrics** | 2 Steps | Strategic priority goal, biggest friction point/challenge (with active indicator badge) |
| **6. Operations** | 2 Steps | Daily time-consuming operational area, repetitive automation opportunity input with 4 quick suggestion chips |
| **7. Technology** | 2 Steps | Team software comfort level, active digital software stack (Connected Ecosystem vs Manual Workflow) |
| **8. Tools & Systems** | 1 Step | Multi-select daily stack (WhatsApp Business, Google Business, Meta Ads, Shopify, CRM, Accounting, etc.) |
| **9. People** | 2 Steps | Current team headcount bracket, multi-select support and advisory areas where external help is needed |
| **10. Finance** | 2 Steps | Monthly net profit bracket, targeted monthly marketing budget allocation |

---

## Tech Stack

### Frontend
- **Framework**: React 19 (via Create React App and CRACO)
- **Styling**: Tailwind CSS, PostCSS, Lucide React Icons
- **Motion & Scrolling**: Framer Motion, Lenis Smooth Scroll
- **State & Data Fetching**: TanStack React Query, Axios, Sonner Toasts
- **UI Components**: Radix UI Primitives (Shadcn style)

### Backend
- **Framework**: FastAPI (Python 3.10+)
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
│   │   │   ├── questionnaire/  # 10-Module sequential assessment wizard
│   │   │   ├── site/           # Landing page sections (Hero, Nav, Compare, etc.)
│   │   │   └── ui/             # Radix UI components (Dialog, Buttons, Forms)
│   │   ├── data/               # Static datasets and book content
│   │   ├── fonts/              # Gilroy custom fonts
│   │   ├── App.js              # Application routes and Lenis initialization
│   │   ├── index.css           # Global typography and design tokens
│   │   └── index.js            # React root and QueryClient provider
│   ├── .env                    # Frontend environment config (git-ignored)
│   ├── craco.config.js         # CRACO build and dev-server configuration
│   ├── package.json            # Frontend dependencies and postinstall scripts
│   └── tailwind.config.js      # Custom theme colors and borderRadius
├── memory/                     # PRD and product design specs
├── .gitignore                  # Root Git ignore rules
└── README.md                   # Setup and usage guide
```

---

## Environment Variables

### Backend (`backend/.env`)
| Variable | Description | Default |
|---|---|---|
| `MONGO_URL` | MongoDB connection URI (Local or Atlas) | `mongodb://localhost:27017` |
| `DB_NAME` | MongoDB database name | `purple_business` |
| `ADMIN_KEY` | Secret token to access lead lists | `your_secret_admin_key` |
| `CORS_ORIGINS` | Allowed origins separated by comma | `http://localhost:3000` |

### Frontend (`frontend/.env`)
| Variable | Description | Default |
|---|---|---|
| `REACT_APP_BACKEND_URL` | Base URL of the FastAPI backend server | `http://localhost:8000` |

---

## Key Pages and Routes

- **`/`**: Main landing page with Hero, Live Waitlist Counter, Dynamic ROI Calculator, Bento Grid, Video Ads Collage, and Lead Capture.
- **`/questionnaire`**: 10-Module structural onboarding assessment framework with sequential step-by-step navigation, animated roadmap, and progress tracking.
- **`/books`**: Library of business and growth strategy books.
- **`/books/:slug`**: Interactive 3D chapter reader with reading progress bar.

---

## Troubleshooting and Common Errors

### 1. `npm : The term 'npm' is not recognized` (Windows)
If you recently installed Node.js, your active terminal session has not reloaded the system `PATH`.
- **Solution**: Close and reopen your terminal, or refresh the environment in PowerShell:
  ```powershell
  $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
  ```

### 2. Peer Dependency Warnings during `npm install`
React 19 uses newer package versions that require legacy peer dependency resolution.
- **Solution**: Always run `npm install` with `--legacy-peer-deps`:
  ```bash
  npm install --legacy-peer-deps
  ```

### 3. `Cannot find module 'ajv/dist/compile/codegen'`
This happens when `craco` or `schema-utils` hoists an older `ajv` version.
- **Solution**: Run the automated postinstall script from the `frontend` folder:
  ```bash
  npm run postinstall
  ```
  This automatically copies the required AJV 8 distribution into `ajv-keywords`.

### 4. Port Conflict (`Port 3000 is already in use`)
If port 3000 is in use, you can free it:
- **Windows (PowerShell)**:
  ```powershell
  Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
  ```
- **macOS / Linux**:
  ```bash
  npx kill-port 3000
  ```

### 5. Running without MongoDB
If you do not have MongoDB installed, the frontend will still run completely fine. The Landing Page and Questionnaire do not require MongoDB to operate. MongoDB is only needed if you want to store lead capture submissions via the backend API.

---

## License

This project is proprietary and built for Purple Business. All rights reserved.
