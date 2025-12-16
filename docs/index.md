# demo-service-4

## Overview

demo-service-4

## Quick Start
```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Run tests
npm test
```

## API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check

- `GET /db-test` - Database connection test


## Environment Variables

- `PORT` - Server port (default: 3000)

- `DATABASE_URL` - PostgreSQL connection string



## Architecture

[Add architecture diagram here]

## Deployment

This service is deployed via ArgoCD. See `k8s/` directory for Kubernetes manifests.
