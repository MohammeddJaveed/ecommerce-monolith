# ADR-002: Project Structure

## Context

As the application grows, maintaining code becomes difficult if related files are scattered across the project.

The project should:

- Be easy to navigate.
- Support future feature additions.
- Allow independent development of modules.
- Simplify future migration to microservices.

## Decision

We will use a feature-based (module-based) architecture.

Each business domain will have its own module.

Examples:

- Auth
- Users
- Products
- Orders
- Cart
- Reviews

Each module will contain its own:

- Controllers
- Services
- Repositories
- Routes
- DTOs
- Documentation

## Consequences

### Benefits

- Better code organization.
- Easier onboarding for new developers.
- Clear ownership of business logic.
- Simplifies extraction into microservices later.

### Tradeoffs

- More folders and files initially.
- Requires discipline to maintain boundaries between modules.

## Alternatives Considered

### Layer-Based Structure

Example:

controllers/
services/
repositories/
models/

Pros:

- Simple for small projects.

Cons:

- Hard to manage as the project grows.
- Related files become scattered across multiple folders.

### Monolithic Single Folder

Pros:

- Very quick to start.

Cons:

- Difficult to maintain.
- Poor scalability.
