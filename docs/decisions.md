# Decision Log

Architecture and requirements decisions for StockRoom (Zenmark Digital, BRD `LV/DEL/BRD/2026-117`).

| Date | Decision | Rationale | Status |
| --- | --- | --- | --- |
| 2026-12-07 | Monorepo layout with `web/` (React 18 + TS) and `api/` (Node + TS + Express + Prisma) | Matches LogicVeda Starter Kit and Annexure A.1 | Accepted |
| 2026-12-07 | Enforce `companyId` scope on domain models and API queries | Required by BRD R3 and Annexure A.2 (multi-company isolation returning not found) | Accepted |
