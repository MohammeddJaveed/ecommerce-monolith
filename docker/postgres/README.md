# PostgreSQL Docker Setup

## Purpose

Runs PostgreSQL inside a Docker container to provide a consistent local development environment.

## Why Docker?

- Eliminates local PostgreSQL installation differences.
- Ensures every developer uses the same database version.
- Makes onboarding easier.
- Mirrors production deployment practices.

## Current Configuration

- PostgreSQL 17
- Port: 5432
- Persistent Docker Volume

## Future

Additional services will be added to the Docker Compose stack:

- Redis
- Kafka
- Prometheus
- Grafana
- Application Container
