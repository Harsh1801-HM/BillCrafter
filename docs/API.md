# BillCrafter - REST API Specification

Base URL: `/api/v1`

## 1. Authentication Endpoints (`/api/v1/auth`)

| Method | Path | Description | Access |
|---|---|---|---|
| `POST` | `/auth/register` | Register new user account | Public |
| `POST` | `/auth/login` | Authenticate user & return JWT tokens | Public |
| `POST` | `/auth/refresh` | Refresh JWT access token with refresh token rotation | Public |
| `POST` | `/auth/logout` | Revoke active refresh token | Authenticated |
| `POST` | `/auth/forgot-password`| Send password reset instructions | Public |
| `POST` | `/auth/reset-password` | Complete password reset with secure token | Public |
| `POST` | `/auth/verify-email` | Verify email address with code/token | Public |

## 2. User Profile Endpoints (`/api/v1/users`)

| Method | Path | Description | Access |
|---|---|---|---|
| `GET` | `/users/me` | Fetch authenticated user details | Authenticated |
| `PUT` | `/users/me` | Update personal profile | Authenticated |
| `GET` | `/users/me/profile` | Detailed summary of user & businesses | Authenticated |

## 3. Business Profile Endpoints (`/api/v1/businesses`)

| Method | Path | Description | Access |
|---|---|---|---|
| `POST` | `/businesses` | Create a new business profile | Authenticated |
| `GET` | `/businesses` | List all businesses owned by user | Authenticated |
| `GET` | `/businesses/{id}` | Get business profile details | Owner |
| `PUT` | `/businesses/{id}` | Update business profile details | Owner |
| `DELETE`| `/businesses/{id}` | Archive business profile | Owner |
| `PUT` | `/businesses/{id}/settings` | Update invoice/currency settings | Owner |

## 4. Customer Endpoints (`/api/v1/businesses/{businessId}/customers`)

| Method | Path | Description | Access |
|---|---|---|---|
| `POST` | `/businesses/{businessId}/customers` | Create new customer | Business Owner |
| `GET` | `/businesses/{businessId}/customers` | Search & paginate customers | Business Owner |
| `GET` | `/businesses/{businessId}/customers/{id}`| Get customer profile | Business Owner |
| `PUT` | `/businesses/{businessId}/customers/{id}`| Update customer profile | Business Owner |
| `DELETE`| `/businesses/{businessId}/customers/{id}`| Archive customer | Business Owner |

## 5. Product Endpoints (`/api/v1/businesses/{businessId}/products`)

| Method | Path | Description | Access |
|---|---|---|---|
| `POST` | `/businesses/{businessId}/products` | Create product or service | Business Owner |
| `GET` | `/businesses/{businessId}/products` | Search, filter & paginate products | Business Owner |
| `GET` | `/businesses/{businessId}/products/{id}` | Get product details | Business Owner |
| `PUT` | `/businesses/{businessId}/products/{id}` | Update product | Business Owner |
| `DELETE`| `/businesses/{businessId}/products/{id}` | Archive product | Business Owner |

## 6. Dashboard Endpoints (`/api/v1/businesses/{businessId}/dashboard`)

| Method | Path | Description | Access |
|---|---|---|---|
| `GET` | `/businesses/{businessId}/dashboard` | Return real business metrics | Business Owner |
