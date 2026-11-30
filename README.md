# Invento — Full-Stack Inventory Management System

A production-ready, full-stack **Inventory Management System** built with **Angular** (v20 Standalone Components, Tailwind CSS), **Spring Boot 3+** (Java 17/21, Spring Security 6, Spring Data JPA, JWT), and **MySQL**.

---

## 📑 Table of Contents
- [Architecture & Tech Stack](#architecture--tech-stack)
- [Monorepo Directory Structure](#monorepo-directory-structure)
- [Database Setup (MySQL)](#database-setup-mysql)
- [Backend Configuration & Execution](#backend-configuration--execution)
- [Frontend Configuration & Execution](#frontend-configuration--execution)
- [API Endpoints Reference](#api-endpoints-reference)
- [Stock Status Business Logic](#stock-status-business-logic)
- [Key Features](#key-features)

---

## 🛠 Architecture & Tech Stack

- **Backend:**
  - Spring Boot 3.3.5 / Java 17+
  - Spring Security 6 with stateless JWT Authentication (HMAC-SHA256)
  - Spring Data JPA with Hibernate (`spring.jpa.hibernate.ddl-auto=update`)
  - Jakarta Bean Validation (`@NotBlank`, `@Email`, `@Min`, `@DecimalMin`)
  - Global `@RestControllerAdvice` error handler with standardized HTTP error responses (`400`, `401`, `403`, `404`, `409`)
- **Frontend:**
  - Angular 20 Standalone Components & Typed Reactive Forms
  - Tailwind CSS v3 with Deep Slate/Navy modern dark mode theme (`#0f172a`, `#1e293b`)
  - Functional HTTP Interceptors (`authInterceptor`) for automated `Authorization: Bearer <token>` injection
  - Route Guards (`authGuard`, `guestGuard`) for route security
  - Real-time stock status preview badge, toast notification system, and summary metrics
- **Database:**
  - MySQL 8.0+

---

## 📁 Monorepo Directory Structure

```text
Order-Management-System/
├── backend/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/com/inventory/system/
│       │   │   ├── config/
│       │   │   ├── controller/
│       │   │   │   ├── AuthController.java
│       │   │   │   └── ProductController.java
│       │   │   ├── dto/
│       │   │   │   ├── AuthRequest.java
│       │   │   │   ├── AuthResponse.java
│       │   │   │   ├── DashboardSummaryResponse.java
│       │   │   │   ├── ErrorResponse.java
│       │   │   │   ├── ProductRequest.java
│       │   │   │   ├── ProductResponse.java
│       │   │   │   ├── RegisterRequest.java
│       │   │   │   └── UserProfileResponse.java
│       │   │   ├── entity/
│       │   │   │   ├── Product.java
│       │   │   │   ├── ProductStatus.java
│       │   │   │   └── User.java
│       │   │   ├── exception/
│       │   │   │   ├── BadRequestException.java
│       │   │   │   ├── DuplicateResourceException.java
│       │   │   │   ├── GlobalExceptionHandler.java
│       │   │   │   ├── ResourceNotFoundException.java
│       │   │   │   └── UnauthorizedException.java
│       │   │   ├── repository/
│       │   │   │   ├── ProductRepository.java
│       │   │   │   └── UserRepository.java
│       │   │   ├── security/
│       │   │   │   ├── AuthEntryPointJwt.java
│       │   │   │   ├── AuthTokenFilter.java
│       │   │   │   ├── JwtUtils.java
│       │   │   │   ├── SecurityConfig.java
│       │   │   │   ├── UserDetailsImpl.java
│       │   │   │   └── UserDetailsServiceImpl.java
│       │   │   ├── service/
│       │   │   │   ├── AuthService.java
│       │   │   │   └── ProductService.java
│       │   │   └── InventoryApplication.java
│       │   └── resources/
│       │       └── application.properties
│       └── test/
├── frontend/
│   ├── angular.json
│   ├── package.json
│   ├── tailwind.config.js
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── dashboard/dashboard.component.ts
│   │   │   │   ├── login/login.component.ts
│   │   │   │   ├── navbar/navbar.component.ts
│   │   │   │   ├── register/register.component.ts
│   │   │   │   └── toast/toast.component.ts
│   │   │   ├── guards/auth.guard.ts
│   │   │   ├── interceptors/auth.interceptor.ts
│   │   │   ├── models/
│   │   │   │   ├── product.model.ts
│   │   │   │   └── user.model.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── product.service.ts
│   │   │   │   └── toast.service.ts
│   │   │   ├── app.config.ts
│   │   │   ├── app.routes.ts
│   │   │   ├── app.html
│   │   │   └── app.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   └── styles.css
└── README.md
```

---

## 🗄 Database Setup (MySQL)

1. Open your MySQL client (MySQL CLI, MySQL Workbench, DBeaver, etc.) and create the database:

```sql
CREATE DATABASE inventory_db;
```

2. The application is configured with `spring.jpa.hibernate.ddl-auto=update`. When the backend starts up, Hibernate will automatically create the tables with all constraints and indices:
   - `users` table:
     - `id` (BIGINT, PK, Auto-Increment)
     - `full_name` (VARCHAR, Not Null)
     - `email` (VARCHAR, Unique, Not Null)
     - `password` (VARCHAR, Not Null — BCrypt hashed)
     - `created_at` (TIMESTAMP)
   - `products` table:
     - `id` (BIGINT, PK, Auto-Increment)
     - `sku` (VARCHAR, Unique, Not Null)
     - `name` (VARCHAR, Not Null)
     - `category` (VARCHAR, Not Null)
     - `quantity` (INT, Not Null, Default 0)
     - `price` (DECIMAL(10, 2), Not Null)
     - `status` (VARCHAR: `IN_STOCK`, `LOW_STOCK`, `OUT_OF_STOCK`)
     - `user_id` (BIGINT, Foreign Key referencing `users.id`)
     - `created_at` (TIMESTAMP)
     - `updated_at` (TIMESTAMP)

---

## ⚙️ Backend Configuration & Execution

### Configuration Placeholders
The backend configuration is located in `backend/src/main/resources/application.properties`:

```properties
# Server Port (configured to 8081 to avoid conflict with XAMPP Apache on 8080)
server.port=8081

# Database Configuration
spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/inventory_db?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD:}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update

# JWT Secret & Expiration (24 hours)
app.jwt.secret=404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970
app.jwt.expiration-ms=86400000

# CORS
app.cors.allowed-origins=http://localhost:4200
```

You can pass your MySQL credentials either by setting environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`) or editing `application.properties`.

### Exact Commands to Run Backend

Navigate to `/backend`:
```bash
cd backend
```

Build the backend:
```bash
mvn clean compile
```

Run the Spring Boot application:
```bash
mvn spring-boot:run
```
The backend starts up on `http://localhost:8081`.

---

## 💻 Frontend Configuration & Execution

The Angular frontend is pre-configured with Tailwind CSS, standalone components, and proxy/API routes connecting to `http://localhost:8081`.

### Exact Commands to Run Frontend

Navigate to `/frontend`:
```bash
cd frontend
```

Install dependencies (already installed, or if starting on a new machine):
```bash
npm install
```

Build the frontend:
```bash
npm run build
```

Start the Angular development server:
```bash
npm start
```
or:
```bash
ng serve
```

The frontend application will be available at `http://localhost:4200`.

---

## 📡 API Endpoints Reference

All endpoints under `/api/products/**` require the header:
`Authorization: Bearer <JWT_TOKEN>`

| HTTP Method | Endpoint | Access | Description | Request Body / Query Params | Response Code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new user account & return JWT | `{"fullName", "email", "password"}` | `201 Created` |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT token | `{"email", "password"}` | `200 OK` |
| `GET` | `/api/auth/me` | Authenticated | Retrieve authenticated user profile | None | `200 OK` |
| `GET` | `/api/products` | Authenticated | List all products of logged-in user | `?search=`, `?category=`, `?status=` | `200 OK` |
| `GET` | `/api/products/summary` | Authenticated | Get dashboard cards summary metrics | None | `200 OK` |
| `GET` | `/api/products/{id}` | Authenticated | Get a single product by ID (user-owned) | Path variable `{id}` | `200 OK` / `404` |
| `POST` | `/api/products` | Authenticated | Create a new product (status auto-calculated) | `{"sku", "name", "category", "quantity", "price"}` | `201 Created` / `409` |
| `PUT` | `/api/products/{id}` | Authenticated | Update product (status recalculated) | Path variable `{id}` + JSON body | `200 OK` / `404` / `409` |
| `DELETE` | `/api/products/{id}` | Authenticated | Delete a product (user-owned) | Path variable `{id}` | `200 OK` / `404` |

---

## 📊 Stock Status Business Logic

The stock `status` is **automatically calculated** on every create (`@PrePersist`) and update (`@PreUpdate`) based on the item `quantity`:

| Quantity Range | Computed Status | Visual Indicator |
| :--- | :--- | :--- |
| `0` units | `OUT_OF_STOCK` | Rose / Red badge + Alert |
| `1` to `10` units | `LOW_STOCK` | Amber / Yellow badge + Warning |
| `> 10` units | `IN_STOCK` | Emerald / Green badge + Live Pulse |

---

## ✨ Key Features

1. **Authentication & Security:**
   - Stateless JWT tokens stored securely in `localStorage`.
   - Functional HTTP interceptor automatically appends the Bearer token to all outgoing requests.
   - Guarded routes redirect unauthenticated users to `/login` and redirect logged-in users away from auth forms.
   - Users can strictly view and modify **only** their own inventory products.
2. **Real-Time Inventory Dashboard:**
   - Top summary cards: Total Products, Low Stock Items, Out of Stock Items, and Total Inventory Value (`quantity * price`).
   - Dynamic search by name or SKU.
   - Status filtering (`ALL`, `IN_STOCK`, `LOW_STOCK`, `OUT_OF_STOCK`) and category filtering.
   - Live modal form with real-time status calculation preview.
   - Safe delete confirmation modal.
   - Non-blocking toast notification system for success and error states.
