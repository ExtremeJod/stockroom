# StockRoom — Zenmark Digital Stock Control System

Release 1.0 monorepo for Zenmark Digital (Lucknow & Kanpur), built with React 18 + TypeScript (`web/`) and Node.js + TypeScript + Express + Prisma + Redis + BullMQ + Socket.io (`api/`).

## Prerequisites

- Node.js 22+
- Docker Desktop (for PostgreSQL & Redis)
- Git

## Local Setup

1. **Start PostgreSQL and Redis**
   ```bash
   docker compose up -d postgres redis
   ```

2. **Configure API environment**
   Copy `api/.env.example` to `api/.env` and verify `DATABASE_URL` and `REDIS_URL`.

3. **Run API**
   ```bash
   cd api
   npm install
   npx prisma generate
   npx prisma migrate dev
   npm run dev
   ```

4. **Run Web**
   ```bash
   cd web
   npm install
   npm run dev
   ```
