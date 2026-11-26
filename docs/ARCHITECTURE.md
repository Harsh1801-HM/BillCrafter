# BillCrafter - System Architecture

## 1. High-Level Overview

BillCrafter is designed as a **modular monolith** with clear bounded contexts, strict data isolation, and decoupled frontend-backend communication via RESTful APIs.

```
+-------------------------------------------------------------------+
|               Mobile Client (React Native + Expo)                 |
|  - Expo Router (File-based Navigation)                            |
|  - Zustand (Auth & Active Business Context)                       |
|  - TanStack Query (Server State Caching & Optimistic Updates)     |
|  - NativeWind / Tailwind CSS (Design System Tokens)               |
+---------------------------------+---------------------------------+
                                  |
                           HTTPS / REST (JSON)
                                  |
                                  v
+---------------------------------+---------------------------------+
|              Spring Boot 3 (Java 21) Backend                      |
|                                                                   |
|  [Security & Auth Filter]  <---> [JWT & Refresh Token Manager]    |
|                                                                   |
|  [User Context]             [Business Context & Isolation]        |
|  [Customer Context]         [Product Context]                     |
|  [Invoice Context (Fnd.)]   [Payment Context (Fnd.)]              |
|  [Dashboard Context]        [Audit & Event Logging]               |
+---------------------------------+---------------------------------+
                                  |
                             JDBC / JPA
                                  |
                                  v
+---------------------------------+---------------------------------+
|                       MySQL 8 Database                            |
|  - Flyway Versioned Migrations                                    |
|  - Strict Foreign Keys & Unique Constraints                       |
|  - Business Isolation via Tenant Foreign Key                      |
+-------------------------------------------------------------------+
```

## 2. Multi-Tenancy & Data Isolation Model

- A user can register once and create or manage **multiple business profiles** (e.g., freelance design vs. retail shop).
- All business entities (`customers`, `products`, `invoices`, `settings`) have a mandatory foreign key reference to `business_profiles(id)`.
- **Security Rule**: The backend enforces ownership checks in the service/security layer. A user cannot access or mutate any resource where `business_profile.user_id != authenticated_user.id`.
- Data is never isolated purely by client-side filters.

## 3. Technology Choices

### Mobile Frontend
- **React Native & Expo**: Cross-platform portability (Android & iOS) from a single TypeScript codebase.
- **Expo Router**: Deep-linking, file-based routing, and fluid native transitions.
- **NativeWind**: Utility-first styling delivering consistent tokens (Deep Navy `#111827`, Electric Blue `#2563EB`, Teal `#14B8A6`).
- **Zustand**: Fast, lightweight client-side state for active session, current business profile selection, and offline flags.
- **TanStack Query v5**: Network resilience, automatic caching, revalidation, and background data synchronization.

### Backend
- **Java 21**: Virtual threads ready, high performance, robust type safety.
- **Spring Boot 3**: Production-grade ecosystem with Spring Web, Spring Security 6, Spring Data JPA.
- **Flyway**: Deterministic database schema evolution across dev, staging, and production.
- **OpenAPI 3 / Swagger**: Auto-documented, interactive REST contracts.
