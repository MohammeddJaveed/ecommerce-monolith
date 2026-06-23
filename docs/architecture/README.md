# E-Commerce Monolith Architecture

## Overview

This project is a production-oriented E-Commerce Backend built using:

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Prisma

The application follows a modular architecture where each business domain is isolated into its own module.

The design intentionally prepares the application for future migration to microservices.

---

# High Level Architecture

Client
↓
Routes
↓
Controller
↓
Service
↓
Repository
↓
Database

---

# Request Lifecycle

Example:

POST /api/v1/auth/register

1. Request reaches Route.
2. Route forwards request to Controller.
3. Controller validates and passes data to Service.
4. Service executes business logic.
5. Service calls Repository.
6. Repository interacts with PostgreSQL through Prisma.
7. Response is returned to the client.

---

# Modules

## Auth Module

Responsibilities:

- Register users
- Login users
- Refresh tokens
- Logout users

---

## Users Module

Responsibilities:

- User profiles
- User management
- User information updates

---

## Products Module

Responsibilities:

- Product management
- Product search
- Product updates

---

## Categories Module

Responsibilities:

- Product categorization
- Category management

---

## Cart Module

Responsibilities:

- Add products to cart
- Remove products from cart
- Update cart quantities

---

## Orders Module

Responsibilities:

- Create orders
- View order history
- Order management

---

## Reviews Module

Responsibilities:

- Product reviews
- Product ratings

---

## Notifications Module

Responsibilities:

- Welcome notifications
- Order notifications
- Password reset notifications

Current implementation:

- Console-based notifications

Future implementation:

- Email notifications
- Kafka consumers

---

# Authentication Flow

User
↓
Login Request
↓
Auth Controller
↓
Auth Service
↓
Password Verification
↓
JWT Generation
↓
Response

---

# Authorization Strategy

Role-Based Access Control (RBAC)

Roles:

- USER
- ADMIN

Examples:

USER:

- View products
- Create orders

ADMIN:

- Manage products
- Manage categories
- Manage users

---

# Database Access Pattern

Controller
↓
Service
↓
Repository
↓
Prisma
↓
PostgreSQL

Controllers must never directly access the database.

Services contain business logic.

Repositories contain data access logic.

---

# Error Handling Strategy

Centralized Error Handling

Benefits:

- Consistent responses
- Easier debugging
- Cleaner controllers

Standard Error Response:

{
"success": false,
"message": "Error message",
"errors": []
}

---

# Logging Strategy

Application events will be logged using Winston.

Examples:

- User login
- User registration
- Order creation
- Failed requests
- System errors

Future:

- Grafana Loki integration

---

# Security Strategy

- Password hashing using bcrypt
- JWT authentication
- Refresh token support
- Rate limiting
- Input validation
- Helmet security headers
- CORS configuration

---

# Future Evolution

The monolith will later be transformed into microservices.

Potential services:

- Auth Service
- Product Service
- Order Service
- Notification Service

Communication:

- Kafka
- Redis
- API Gateway

This architecture document should evolve as the project grows.
