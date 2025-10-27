# Lene Cakes - Backend API

Backend REST API for Lene Cakes online ordering system.

## Description

Site para mostrar os bolos disponíveis e permitir que os clientes façam encomendas online.

## Features

- Exibição de Catálogo de Bolos
- Realização de Encomendas Online
- Cadastro de Clientes
- Gestão de Pedidos
- Sistema de Pagamento
- Notificações

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Architecture**: REST API
- **Data Storage**: In-memory (arrays/objects)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env with your configuration
```

### Development

```bash
# Run development server with hot reload
npm run dev
```

The API will be available at `http://localhost:3000/api/v1`

### Build

```bash
# Build for production
npm run build
```

### Production

```bash
# Start production server
npm start
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Linting

```bash
# Check code style
npm run lint

# Fix code style issues
npm run lint:fix
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Endpoints

#### Health Check

```
GET /health
```

Returns server health status.

#### API Routes

All API routes are prefixed with `/api/v1`

- External (public) routes: `/api/v1/external/...`
- Internal (authenticated) routes: `/api/v1/internal/...`

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   ├── v1/                 # Version 1 routes
│   └── index.ts            # Main router
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── tests/                  # Global test utilities
└── server.ts               # Application entry point
```

## Environment Variables

See `.env.example` for all available configuration options.

## Contributing

Please follow the established code standards and patterns documented in the architecture guidelines.

## License

ISC