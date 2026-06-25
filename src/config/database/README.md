# Database Configuration

## Purpose

Provides a centralized database connection using Prisma.

## Responsibilities

- Create a single Prisma Client instance.
- Manage database connectivity.
- Prevent multiple unnecessary database connections.

## Why?

Using one shared Prisma Client improves performance and keeps database access consistent across the application.

# Database Design

## Purpose

This document describes the business entities used in the E-Commerce application and the relationships between them.

The database is designed using relational modeling principles to ensure data consistency, scalability, and maintainability.

---

# Business Entities

## User

Represents customers and administrators.

Responsibilities:

- Authentication
- Profile management
- Order ownership
- Reviews
- Notifications

---

## Category

Groups related products.

Example:

- Electronics
- Clothing
- Books

---

## Product

Represents an item available for purchase.

Belongs to one category.

Can have:

- Reviews
- Cart Items
- Order Items

---

## Cart

Represents a user's active shopping cart.

Contains multiple cart items.

---

## Cart Item

Represents a product added to a cart.

Stores:

- Product
- Quantity

---

## Order

Represents a completed purchase.

Belongs to one user.

Contains multiple order items.

---

## Order Item

Represents a purchased product within an order.

Stores:

- Product
- Quantity
- Purchase Price

---

## Review

Represents customer feedback for a product.

Belongs to:

- User
- Product

---

## Notification

Represents system notifications sent to users.

Initially implemented as application records.

Future versions may integrate email, SMS, or event-driven messaging.

---

# High-Level Relationships

- One User can have many Orders.
- One User can have one Cart.
- One Cart can contain many Cart Items.
- One Category can contain many Products.
- One Product can have many Reviews.
- One Order can contain many Order Items.
- One Product can appear in many Cart Items and Order Items.
