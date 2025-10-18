# Give-Do Expenses

A full-stack expenses tracker with a Node.js/Express + MongoDB backend and a React + Vite frontend. Features JWT auth, CRUD for categories and expenses, monthly summaries, and a modern client with React Query and React Hook Form.

## Monorepo Layout

- `server/` — Express + TypeScript API
- `client/` — React + Vite app (TypeScript)

---

## Screenshots

> Dashboard

![Dashboard](./screenshot/dashboard.png)

> Expenses

![Expenses](./screenshot/expense-page.png)

> Categories

![Categories](./screenshot/category-page.png)

---

## Installation

### Prerequisites
- Node 18+ (recommended 20)
- MongoDB (local or Atlas)

### Backend (server)
1. Copy env and fill values:
   ```bash
   cd server
   cp .env.example .env
   # Required in .env
   # PORT=4000
   # MONGO_URI=mongodb://localhost:27017/give_do_expenses
   # JWT_ACCESS_SECRET=change_me
   # JWT_REFRESH_SECRET=change_me_too
   ```
2. Install deps and run:
   ```bash
   npm install
   npm run dev
   ```

### Frontend (client)
1. Create env and set API URL:
   ```bash
   cd ../client
   echo "VITE_API_URL=http://localhost:4000" > .env
   ```
2. Install deps and run:
   ```bash
   npm install
   npm run dev
   ```

---

## Tools Used

- Backend: Express, TypeScript, Mongoose, Zod, bcryptjs, jsonwebtoken, Helmet, CORS, express-rate-limit
- Frontend: React 18, Vite, TypeScript, React Router, TanStack Query, Axios, React Hook Form, TailwindCSS, Recharts, date-fns
- Testing/Tooling: Jest (server), ESLint/Prettier (recommended), Husky + lint-staged (optional)

---

## Feature Explanation

- Authentication
  - Register/Login with JWT access token; protected routes on the client
  - Logout and route-guarded pages (Dashboard, Expenses, Categories)
- Dashboard
  - Month selector (year + horizontally scrollable month pills)
  - KPIs: Monthly Total, insights (avg daily, days left, top category)
  - Chart: Spend by Category (Pie)
- Expenses
  - Add expense form with: amount (> 0), category dropdown (from your categories), date (defaults to today), note
  - Table shows Date, Category name, Amount, Note
  - Simple pagination controls (Prev/Next)
- Categories
  - List with totals by category (computed client-side from expenses)
- Validation & Errors
  - Server: Zod schemas (email format, password length, ObjectId, amount positive)
  - Client: inline guards for email/password/amount; alerts for success/error

---

## Testing

### Backend (Jest)
- Run tests:
  ```bash
  cd server
  npm test
  ```
- Notes:
  - Included tests cover auth validation (no DB required). For integration tests, set a valid `MONGO_URI` in `.env`.

### Frontend (Vitest + Testing Library)
- Run tests:
  ```bash
  cd client
  npm run test
  ```
- Notes:
  - Example tests cover Dashboard rendering and ExpenseForm submission with mocked data.

---

## Commands Reference

### Backend
```bash
mkdir -p give-do-expenses && cd $_
mkdir server && cd server
npm init -y
npm i express mongoose jsonwebtoken bcryptjs cors helmet morgan zod express-validator
npm i -D nodemon jest ts-jest @types/express @types/jsonwebtoken @types/bcryptjs @types/node typescript ts-node supertest @types/supertest
npx tsc --init
```

### Frontend
```bash
cd .. && npm create vite@latest client -- --template react-ts
cd client
npm i react-router-dom @tanstack/react-query axios react-hook-form recharts
```
