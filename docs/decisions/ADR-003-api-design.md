# ADR-003: API Design Standards

## Context

The application will expose multiple APIs across different domains such as authentication, users, products, orders, carts, reviews, and notifications.

To ensure consistency, maintainability, and ease of client integration, we need standardized API design conventions.

## Decision

We will follow RESTful API design principles.

### API Versioning

All endpoints will be prefixed with:

/api/v1

Examples:

GET /api/v1/products

POST /api/v1/auth/register

### Resource Naming

- Use plural nouns for resources.
- Use lowercase letters.
- Use hyphens when needed.

Examples:

/products
/orders
/order-items

Avoid:

/getProducts
/productList
/fetchOrders

### HTTP Methods

GET -> Retrieve data

POST -> Create data

PUT -> Replace resource

PATCH -> Partial update

DELETE -> Remove resource

### Success Response Format

{
"success": true,
"message": "Product created successfully",
"data": {}
}

### Error Response Format

{
"success": false,
"message": "Validation failed",
"errors": []
}

### Pagination Format

{
"success": true,
"data": [],
"pagination": {
"page": 1,
"limit": 10,
"total": 100,
"totalPages": 10
}
}

## Consequences

### Benefits

- Consistent API behavior.
- Easier frontend integration.
- Easier documentation.
- Simplifies testing.

### Tradeoffs

- Slightly more boilerplate code.
- Requires discipline across modules.

## Alternatives Considered

### No Standard Response Format

Pros:

- Less code.

Cons:

- Inconsistent API responses.
- Harder frontend integration.

### GraphQL

Pros:

- Flexible querying.

Cons:

- Additional complexity for learning-focused project.
- REST is sufficient for current requirements.
