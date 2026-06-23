# ADR-004: Authentication Strategy

## Context

The application requires secure authentication and authorization for users and administrators.

The authentication solution should:

- Be stateless where possible.
- Scale easily in future microservices architecture.
- Follow industry practices.
- Support role-based access control.
- Allow secure session renewal.

## Decision

We will use:

- JWT Access Tokens
- JWT Refresh Tokens
- bcrypt for password hashing
- Role-Based Access Control (RBAC)

### Access Token

Purpose:

- Authenticate API requests.

Characteristics:

- Short-lived.
- Sent in Authorization header.

Format:

Authorization: Bearer <token>

### Refresh Token

Purpose:

- Generate new access tokens without forcing login.

Characteristics:

- Longer expiration period.
- Stored securely.
- Rotated when refreshed.

### Password Storage

Passwords will never be stored in plain text.

Passwords will be hashed using bcrypt before persistence.

### Authorization

Supported Roles:

- USER
- ADMIN

Authorization decisions will be enforced through middleware.

Examples:

USER:

- Browse products
- Create orders
- Manage own profile

ADMIN:

- Manage products
- Manage categories
- Manage users

## Consequences

### Benefits

- Stateless authentication.
- Suitable for future microservices.
- Reduced database lookups.
- Industry-standard approach.

### Tradeoffs

- Token management complexity.
- Refresh token rotation requires additional implementation.

## Alternatives Considered

### Session-Based Authentication

Pros:

- Easier invalidation.

Cons:

- Less suitable for distributed systems.
- Additional session storage requirements.

### OAuth Only

Pros:

- Useful for third-party authentication.

Cons:

- Unnecessary complexity for initial implementation.
