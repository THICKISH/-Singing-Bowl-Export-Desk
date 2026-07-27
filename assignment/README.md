# Singing Bowl Export Desk - Global Lead Generation & Outreach SaaS Platform

![Singing Bowl Export Desk](https://img.shields.io/badge/Status-Production%20Ready-emerald)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Vite%20%7C%20FastAPI%20%7C%20SQLite%2FPostgreSQL-blue)

A commercial-grade Lead Generation & Email Outreach SaaS Web Application designed for **Singing Bowl Exporters & Artisans**. This platform automates business search across 28+ countries, extracts contact email addresses, phone numbers, and social media handles, organizes lead databases, sends email outreach campaigns with dynamic variable tags, and exports custom CSV reports using Pandas.

---

## 🌟 Key Features

- **Worldwide Lead Generation**: Search importers, wholesale distributors, and sound therapy centers across USA, Germany, Nepal, India, UK, Japan, Australia, Switzerland, and 20+ other countries.
- **Deep Web Crawler & Extractor**: Crawls target company websites and contact pages using `BeautifulSoup` and `httpx` to extract verified emails, phone numbers, and social media links (LinkedIn, Facebook, Instagram, Twitter).
- **Google SerpAPI & Intelligent Fallback**: Direct SerpAPI integration for Google Maps local business queries, backed by an intelligent mock lead generator for out-of-the-box demonstration.
- **Interactive Lead Database Table**: Enterprise-grade data grid supporting pagination, multi-column sorting, search filters, column hide/visibility toggles, bulk email outreach, and bulk deletion.
- **Dynamic Email Campaign Studio**: HTML email builder with dynamic tag replacement (`{{company}}`, `{{website}}`, `{{country}}`, `{{email}}`, etc.), test email dispatcher, and SMTP connection validator.
- **Pandas CSV Exporter**: Custom CSV export hub with filtering presets (Only Contacted, Only Failed, USA Only, UK Only, or Custom Country & Workflow Status).
- **Visual Analytics Dashboard**: Recharts-powered interactive graphs displaying lead acquisition growth, geographic country breakdown, category distributions, and email delivery success rates.
- **Dark Mode & Glassmorphic UI**: Ultra-modern SaaS user experience built with Framer Motion micro-animations, glassmorphism CSS panels, glowing badges, and responsive sidebar navigation.
- **PostgreSQL & SQLite Dual Compatibility**: SQLAlchemy engine configured for instant zero-config SQLite usage, easily pointed to production PostgreSQL via environment variables.

---

## 🏗️ Architecture & Technology Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom glassmorphism directives & dark mode support
- **State & Router**: React Router v6, Context API
- **Animations**: Framer Motion
- **Icons & Charts**: Lucide React Icons, Recharts
- **HTTP & Toast**: Axios, React Hot Toast

### Backend
- **Framework**: Python FastAPI (Async RESTful endpoints)
- **Database ORM**: SQLAlchemy (SQLite default, PostgreSQL compatible)
- **Data Processing**: Pandas, Pydantic v2
- **Scraping Engine**: BeautifulSoup4, httpx, lxml, fake-useragent, re regex pattern matcher
- **Email Engine**: SMTP client with MIME multipart HTML renderer
- **Server**: Uvicorn ASGI

---

## 📁 Project Folder Structure

```
Singing-Bowl-Export-Desk/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── config/
│   │   │   └── config.py
│   │   ├── database/
│   │   │   ├── models.py
│   │   │   └── session.py
│   │   ├── email/
│   │   ├── routers/
│   │   │   ├── analytics.py
│   │   │   ├── email.py
│   │   │   ├── export.py
│   │   │   ├── health.py
│   │   │   ├── leads.py
│   │   │   ├── search.py
│   │   │   └── settings.py
│   │   ├── scrapers/
│   │   │   └── scraper_service.py
│   │   ├── schemas/
│   │   │   ├── analytics.py
│   │   │   ├── campaign.py
│   │   │   ├── lead.py
│   │   │   ├── search.py
│   │   │   └── settings.py
│   │   ├── services/
│   │   │   ├── analytics_service.py
│   │   │   ├── email_service.py
│   │   │   ├── export_service.py
│   │   │   ├── lead_service.py
│   │   │   └── scraper_service.py
│   │   └── main.py
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── analytics/
│   │   │   │   └── AnalyticsCharts.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── StatCard.jsx
│   │   │   │   └── StatusIndicatorPanel.jsx
│   │   │   ├── email/
│   │   │   │   └── CampaignBuilder.jsx
│   │   │   ├── export/
│   │   │   │   └── ExportPanel.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.jsx
│   │   │   │   └── Sidebar.jsx
│   │   │   ├── leads/
│   │   │   │   ├── LeadDetailModal.jsx
│   │   │   │   └── LeadTable.jsx
│   │   │   ├── search/
│   │   │   │   ├── SearchForm.jsx
│   │   │   │   └── SearchProgress.jsx
│   │   │   └── settings/
│   │   │       └── SettingsForm.jsx
│   │   ├── context/
│   │   │   ├── AppContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── AnalyticsPage.jsx
│   │   │   ├── CampaignPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── ExportPage.jsx
│   │   │   ├── HelpPage.jsx
│   │   │   ├── LeadDatabasePage.jsx
│   │   │   ├── LeadSearchPage.jsx
│   │   │   ├── LogsPage.jsx
│   │   │   └── SettingsPage.jsx
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## ⚡ Quick Start & Setup Instructions

### 1. Backend Setup (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment settings
cp .env.example .env

# Run FastAPI server
uvicorn app.main:app --reload --port 8000
```

FastAPI server runs at: `http://127.0.0.1:8000`
Swagger API Docs available at: `http://127.0.0.1:8000/docs`

---

### 2. Frontend Setup (React Vite)

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start Vite development server
npm run dev
```

Frontend app runs at: `http://localhost:5173`

---

## 🖼️ Application Screenshots & UI Description

1. **Dashboard Home**: Features animated stat cards (Total Leads, Contacted, Emails Sent, Failed, New Leads Today, Active Campaigns, Countries Covered, Success Rate), status indicator panels for Google SerpAPI & SMTP connectivity, and pipeline summary.
2. **Lead Search Desk**: Form with multi-country selection, keywords, category, crawl depth, social link toggles, and live terminal progress stream showing real-time crawler logs and URL status.
3. **Lead Database Grid**: Data grid supporting search, filtering by country & status, column visibility toggle, bulk email outreach, bulk delete, and detailed lead inspector drawer.
4. **Campaign Builder**: HTML template composer with dynamic tag insertion (`{{company}}`, `{{website}}`, etc.), live HTML preview, test email dispatcher, and campaign trigger.
5. **Analytics Desk**: Area chart for lead growth trends, pie chart for email delivery status, and bar charts for top target countries and categories.
6. **CSV Export Center**: Filter presets for exporting custom CSV datasets generated using Pandas.

---

## 🔮 Future Improvements & Scaling

- **PostgreSQL Production Migration**: Update `DATABASE_URL` in `.env` to `postgresql://user:password@localhost:5432/singing_bowl_db`.
- **Celery / Redis Job Queue**: Upgrade background scraping task runner to Celery for asynchronous distributed processing across multiple worker nodes.
- **AI Personalization (LLM)**: Integrate OpenAI / Claude API to generate personalized email opening lines tailored to each lead's website content.

---

## 📜 License

MIT License - Singing Bowl Export Desk 2026. Free for commercial and private use.
