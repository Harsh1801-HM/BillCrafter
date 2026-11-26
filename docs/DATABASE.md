# BillCrafter - Database Architecture & Schema Design

Database: **MySQL 8.0+**
Migration Tool: **Flyway**

## 1. Schema Design Principles

1. **Primary Keys**: UUIDs stored either as `VARCHAR(36)` or binary format to guarantee distributed unicity and safety against enumeration attacks.
2. **Financial Precision**: All monetary values use `DECIMAL(19,4)` to prevent floating-point rounding inaccuracies. Tax percentages use `DECIMAL(5,2)`.
3. **Auditing**: Every core table includes `created_at DATETIME(3) NOT NULL` and `updated_at DATETIME(3) NOT NULL`.
4. **Soft Deletion**: Entities like customers and products feature an `is_archived BOOLEAN NOT NULL DEFAULT FALSE` or `deleted_at DATETIME(3)` column.
5. **Business Partitioning**: Business-scoped tables (`customers`, `products`, `invoices`, etc.) contain `business_id` with a foreign key back to `business_profiles(id)`.

## 2. Table Catalog

| Table | Purpose |
|-------|---------|
| `users` | Stores master user account, email, hashed credentials, verification flags. |
| `refresh_tokens` | Tracks active refresh tokens, expiration, device info, revocation status. |
| `email_verification_tokens`| One-time tokens for confirming user email addresses. |
| `password_reset_tokens` | Secure temporary tokens for forgot password flows. |
| `business_profiles` | Individual business organizations owned by a user. |
| `business_settings` | Currency, invoice prefix, notes, terms, tax configurations per business. |
| `customers` | Client directory specific to a business (billing address, GSTIN, phone, etc.). |
| `products` | Catalog items and services (SKU, rate, tax rate, HSN/SAC, unit) for a business. |
| `invoices` | Header record for created invoices (invoice number, dates, totals, status). |
| `invoice_items` | Line items belonging to an invoice (product, qty, unit price, tax, total). |
| `payments` | Recorded transactions or receipts associated with an invoice. |
| `invoice_counters` | Monotonically increasing sequence counters per business for consecutive invoice IDs. |
| `audit_logs` | Security, compliance, and activity event log. |

## 3. Indexing Strategy

- `users(email)`: Unique index.
- `business_profiles(user_id)`: Index for fast lookup of a user's businesses.
- `customers(business_id, name)`: Composite index for fast searching and sorting.
- `products(business_id, sku)`: Unique constraint per business.
- `invoices(business_id, invoice_number)`: Unique constraint per business.
- `refresh_tokens(token)`: Unique index for lightning-fast token validation.
