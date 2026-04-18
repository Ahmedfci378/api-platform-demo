# API Key Licensing Platform — Demo

A full-stack demo of the Twilio-like API Key Licensing Platform.

---

## Project Structure

```
demo/
├── backend/
│   └── src/
│       ├── config/
│       │   └── db.js                  # PostgreSQL pool
│       ├── db/
│       │   ├── migrate.js             # Creates all tables
│       │   └── seed.js                # Seeds default plans
│       ├── models/
│       │   ├── plan.model.js
│       │   ├── company.model.js
│       │   ├── apiKey.model.js
│       │   ├── call.model.js
│       │   └── usageLog.model.js
│       ├── services/
│       │   ├── plan.service.js
│       │   ├── company.service.js
│       │   ├── apiKey.service.js
│       │   ├── call.service.js
│       │   └── usage.service.js
│       ├── controllers/
│       │   ├── plan.controller.js
│       │   ├── company.controller.js
│       │   ├── apiKey.controller.js
│       │   ├── call.controller.js
│       │   └── usage.controller.js
│       ├── routes/
│       │   ├── plan.routes.js
│       │   ├── company.routes.js
│       │   ├── apiKey.routes.js
│       │   ├── call.routes.js
│       │   └── usage.routes.js
│       ├── middleware/
│       │   ├── auth.js                # x-api-key validation
│       │   └── errorHandler.js
│       └── index.js                   # App bootstrap only
└── frontend/                          # Next.js 14 dashboard
```

---

## Quick Start

### 1. PostgreSQL Setup

Create the database, then configure your credentials in `backend/.env`:

```bash
# In psql
CREATE DATABASE api_platform;
```

```env
# backend/.env
PORT=4000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=api_platform
DB_USER=postgres
DB_PASSWORD=your_password
```

### 2. Backend

```bash
cd backend
npm install
npm run db:migrate   # creates all tables
npm run db:seed      # inserts default plans
npm run dev          # runs on http://localhost:4000
```

> Uses `nodemon` for auto-reload. Run `npm start` for production mode.

### 3. Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm run dev        # runs on http://localhost:3000
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Architecture

Each request flows through 4 clean layers:

```
Request → Route → Controller → Service → Model → PostgreSQL
```

| Layer | Responsibility |
|-------|---------------|
| **Route** | Defines URL + HTTP method, applies middleware |
| **Controller** | Parses req/res, calls service, sends response |
| **Service** | Business logic, orchestrates models |
| **Model** | Raw SQL queries against PostgreSQL |

---

## How to Use the Demo

1. **Register** your company and pick a plan (Starter / Pro / Enterprise)
2. You'll receive your first **API key** automatically
3. Use the **Dashboard** to:
   - **Overview** — stats, usage bar, recent calls
   - **API Keys** — generate or revoke keys
   - **Make a Call** — simulate a call using your API key
   - **Usage** — endpoint request counts and call history

---

## Backend API Reference

All authenticated endpoints require the header: `x-api-key: <your_key>`

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/plans` | — | List available plans |
| POST | `/register` | — | Register company, get API key |
| GET | `/companies` | — | List all companies (admin) |
| GET | `/api-keys` | ✓ | List your API keys |
| POST | `/api-keys` | ✓ | Generate a new API key |
| DELETE | `/api-keys/:id` | ✓ | Revoke an API key |
| POST | `/call` | ✓ | Simulate a call |
| GET | `/usage` | ✓ | Get usage stats & logs |

### Register Example

```bash
curl -X POST http://localhost:4000/register \
  -H "Content-Type: application/json" \
  -d '{"company_name": "Acme Inc.", "logo_url": "https://example.com/logo.png", "plan_id": "plan_pro"}'
```

### Make a Call Example

```bash
curl -X POST http://localhost:4000/call \
  -H "Content-Type: application/json" \
  -H "x-api-key: sk_your_key_here" \
  -d '{"from_number": "+1 555 000 0001", "to_number": "+20 100 000 0000"}'
```

---

## Tech Stack

| Layer | Tech |
|-------|------|
| Backend | Node.js, Express, pg (PostgreSQL), uuid |
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Database | PostgreSQL |
| Fonts | DM Sans, JetBrains Mono |
