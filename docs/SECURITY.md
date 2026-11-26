# BillCrafter - Security Architecture & Guidelines

## 1. Authentication & Session Security

- **Password Storage**: Passwords are never stored in plaintext. They are hashed using BCrypt with an adaptive work factor (default: 12 rounds).
- **Stateless Tokens**: API authentication uses short-lived JWT access tokens (typically 15-60 minutes).
- **Refresh Token Rotation**: Refresh tokens are stored with unique UUID identifiers in the database. When refreshed, the old refresh token is marked as revoked/replaced, and a new refresh token is issued.
- **Revocation / Logout**: On logout, the refresh token is immediately invalidated in the database.

## 2. Authorization & Tenant Isolation

- **Zero-Trust Ownership Checks**: Every request targeting a business resource (e.g. `/api/v1/businesses/{businessId}/...`) evaluates whether the authenticated user's ID matches `business_profile.user_id`.
- **Query Scoping**: All database queries for customers, products, and invoices include `WHERE business_id = :businessId`. No cross-tenant data leakage is permitted.

## 3. Data Protection

- **Input Validation**: Jakarta Validation annotations (`@NotBlank`, `@Email`, `@Size`, `@Pattern`) validate all incoming requests.
- **SQL Injection Prevention**: Spring Data JPA and Hibernate use parameterized queries exclusively.
- **Sensitive Fields Exclusion**: Passwords, password hashes, and raw verification tokens are excluded from all JSON serializations (`@JsonIgnore`).
- **CORS Protection**: Restricted origins configurable per environment via `CORS_ALLOWED_ORIGINS`.
