# BillCrafter - Development Progress & Milestone Tracker

**Tagline**: *Create. Customize. Calculate. Get Paid.*
**Architecture**: Universal Invoicing Platform | Modular Monolith | React Native (Expo) + Spring Boot (Java 21) + MySQL 8

---

## Milestone Execution & Verification Status

### [x] Milestone 1: Repository & Project Initialization
- [x] Create directory structure (`mobile/`, `backend/`, `database/`, `docs/`)
- [x] Configure comprehensive `.gitignore`
- [x] Create `.env.example`
- [x] Author comprehensive root documentation (`README.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `DEVELOPMENT.md`, `SECURITY.md`)
- [x] Set up tracking in `DEVELOPMENT_PROGRESS.md`

### [x] Milestone 2: Mobile UI & Navigation
- [x] Expo React Native TypeScript project initialization in `mobile/`
- [x] Configure Expo Router, NativeWind/Tailwind, Lucide icons, Zustand, TanStack Query, React Hook Form, Zod
- [x] Implement Design System tokens (Deep Navy `#111827`, Electric Blue `#2563EB`, Teal `#14B8A6`, Neutral backgrounds)
- [x] Screen: Splash Screen with session check (`app/index.tsx`)
- [x] Screen: 3-step Onboarding walkthrough (`app/onboarding.tsx`)
- [x] Screen: Authentication (`app/(auth)/login.tsx`, `register.tsx`, `forgot-password.tsx`, `reset-password.tsx`, `verify-email.tsx`)
- [x] Screen: Business Setup Wizard (`app/business-setup.tsx`)
- [x] Screen: Main Dashboard (`app/(tabs)/index.tsx`)
- [x] Screen: Customer Management (`app/(tabs)/customers.tsx`, `app/customer/add.tsx`, `[id].tsx`, `edit.tsx`)
- [x] Screen: Product Management (`app/product/index.tsx`, `add.tsx`, `[id].tsx`, `edit.tsx`)
- [x] Screen: Invoice Screens Foundation (`app/(tabs)/invoices.tsx`, `create.tsx`, `app/invoice/details.tsx`, `preview.tsx`)
- [x] Screen: Settings & Profile (`app/(tabs)/settings.tsx`)
- [x] 5-Tab Bottom Navigation Layout (`app/(tabs)/_layout.tsx`)

### [x] Milestone 3: Database Migrations & Backend Architecture
- [x] Spring Boot 3.3.5 Maven project structure with Java 21 in `backend/`
- [x] Modular monolith package structure under `com.billcrafter`
- [x] Flyway SQL migrations for tables: `users`, `refresh_tokens`, `email_verification_tokens`, `password_reset_tokens`, `business_profiles`, `business_settings`, `customers`, `products`, `invoices`, `invoice_items`, `payments`, `invoice_counters`, `audit_logs`
- [x] JPA Entities with UUIDs, `DECIMAL(19,4)` financial types, soft-delete flags, audit timestamps

### [x] Milestone 4: Authentication & Security
- [x] Spring Security 6 stateless JWT filter chain
- [x] Password hashing (BCrypt with cost factor 12)
- [x] JWT access token generation and refresh token rotation with revoke tracking
- [x] Endpoints: `POST /api/v1/auth/register`, `login`, `refresh`, `logout`, `forgot-password`, `reset-password`, `verify-email`
- [x] Global exception handling, duplicate email guards

### [x] Milestone 5: Business Profile Management
- [x] Business ownership isolation & authorization checks
- [x] Endpoints: `POST /api/v1/businesses`, `GET /api/v1/businesses`, `GET /api/v1/businesses/{id}`, `PUT /api/v1/businesses/{id}`, `DELETE /api/v1/businesses/{id}`, `PUT /api/v1/businesses/{id}/settings`
- [x] Support for multiple business profiles per user and business archival

### [x] Milestone 6: Customer Management
- [x] Customer repository, service, DTOs, mappers with business tenant isolation
- [x] Endpoints: `POST`, `GET` (search, pagination, sort), `GET /{id}`, `PUT /{id}`, `DELETE /{id}` (soft-delete) under `/api/v1/businesses/{businessId}/customers`

### [x] Milestone 7: Product Management
- [x] Product repository, service, DTOs, mappers with business tenant isolation
- [x] SKU uniqueness within business scope
- [x] Endpoints: `POST`, `GET` (search, pagination, filters), `GET /{id}`, `PUT /{id}`, `DELETE /{id}` under `/api/v1/businesses/{businessId}/products`

### [x] Milestone 8: Dashboard API
- [x] Aggregations for verified business profile metrics
- [x] Endpoint: `GET /api/v1/businesses/{businessId}/dashboard`
- [x] Real counts for customers, products, invoices, and zeroed/calculated financial totals

### [x] Milestone 9: Frontend-Backend Integration
- [x] Axios client with base URL, JWT bearer interceptor, and automatic refresh token rotation
- [x] Zustand stores for Auth session and Active Business Profile
- [x] TanStack Query hooks for Customers, Products, Business, and Dashboard
- [x] Connect all UI screens to live backend endpoints

### [x] Milestone 10: Testing & Verification
- [x] Backend Maven compilation: 72 source files + 6 test files compiled cleanly
- [x] Backend JUnit 5 test suite: **11 tests executed, 0 failures, 0 errors** (BUILD SUCCESS)
- [x] Verification of authorization barriers and cross-business isolation
- [x] TypeScript strict check: **0 errors** (`tsc -p tsconfig.json --noEmit`)
- [x] Expo Android bundle: **SUCCESS** (2845 modules → 5.89 MB Hermes bytecode, `dist/`)
  - Fixed: `query-string` downgraded from v10 → v8.2.0 (Hermes incompatible `v` regex flag in v10)
  - Fixed: Added missing packages: `query-string`, `expo-secure-store`, `expo-image-picker`, `expo-font`, `expo-splash-screen`
- [x] Package audit: All 24 direct dependencies listed in `package.json`

### [x] Schema Fix: V2 Migration — payments.updated_at (2026-11-11)

**Problem:**
Spring Boot startup failed with:
> `Schema-validation: missing column [updated_at] in table [payments]`

**Root Cause Analysis:**
- `Payment` entity extends `BaseEntity` which maps `updated_at` as `@LastModifiedDate NOT NULL`
- V1 migration created the `payments` table **without** `updated_at` (only had `created_at`)
- All other BaseEntity-backed tables (`users`, `refresh_tokens`, `business_profiles`, `business_settings`, `customers`, `products`, `invoices`) had `updated_at` — only `payments` was missing it
- Entities NOT extending BaseEntity (`InvoiceItem`, `EmailVerificationToken`, `PasswordResetToken`, `AuditLog`) correctly have no `updated_at` mapping

**Fix Applied:**
- Created `V2__fix_payments_updated_at.sql` — adds `updated_at DATETIME(3) NOT NULL` column to `payments` table
- Did NOT modify V1 (already applied — modifying applied migrations corrupts Flyway state)
- Did NOT drop any data
- Did NOT disable Hibernate schema validation

**Verification:**
- `mvn test` → **11/11 PASSED**, BUILD SUCCESS (H2 in-memory, schema via create-drop)
- `mvn spring-boot:run` against live MySQL:
  - Flyway: `Successfully validated 2 migrations`
  - Flyway: `Migrating schema billcrafter_db to version "2 - fix payments updated at"` ✅
  - Flyway: `Successfully applied 1 migration, now at version v2` ✅
  - Hibernate: `Initialized JPA EntityManagerFactory` ✅ (no schema-validation errors)
  - Tomcat: `Tomcat started on port 8080` ✅
  - **`Started BillCrafterApplication in 23.005 seconds`** ✅

---

## Verified Commands

### Backend
```bash
cd backend
mvn test                           # 11/11 pass
mvn spring-boot:run -Pdev         # starts on port 8080 (needs MySQL)
```

### Mobile
```bash
cd mobile
npm install                        # installs 1013 packages
npx tsc -p tsconfig.json --noEmit  # 0 TypeScript errors
npx expo export --platform android # bundles to dist/ (2845 modules)
npx expo start                     # dev server for Expo Go
```

### Database (one-time setup)
```sql
CREATE DATABASE IF NOT EXISTS billcrafter_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'billcrafter_user'@'localhost' IDENTIFIED BY 'YourStrongPassword@2026';
GRANT ALL PRIVILEGES ON billcrafter_db.* TO 'billcrafter_user'@'localhost';
FLUSH PRIVILEGES;
```

### Environment (copy from .env.example)
```bash
# backend/src/main/resources/.env (or set OS env vars)
DB_HOST=localhost
DB_PORT=3306
DB_NAME=billcrafter_db
DB_USERNAME=billcrafter_user
DB_PASSWORD=YourStrongPassword@2026
JWT_SECRET=<64-byte-hex-string>
JWT_EXPIRATION=900000
JWT_REFRESH_EXPIRATION=604800000
```

---

## Pending (Phase 4)
- [ ] Invoice PDF generation (Apache PDFBox or iText)
- [ ] Payment recording engine
- [ ] Push notifications (Expo Push Notifications)
- [ ] Real logo upload (S3/MinIO integration)
- [ ] Email delivery (SendGrid/SMTP)
