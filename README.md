# NestJS Boilerplate

A robust and scalable NestJS boilerplate built with **Hexagonal Architecture (DDD)** principles, designed to jumpstart your backend development.

## 🚀 Features

-   **Hexagonal Architecture**: Clear separation of concerns with `Application`, `Domain`, and `Infrastructure` layers.
-   **Dependency Injection**: Loose coupling using extensive DI patterns (e.g., `InjectionToken`).
-   **In-Memory Repository**: Comes with a built-in in-memory database implementation for rapid prototyping and testing, easily swappable with real databases.
-   **Swagger Documentation**: Fully integrated OpenAPI (Swagger) documentation available at `/api/docs`.
-   **Authentication Ready**: Includes a `MockAuthGuard` to simulate protected routes.
-   **Pagination**: Built-in support for paginated responses.
-   **Environment Validation**: Robust configuration management using `class-validator`.
-   **Code Quality**: Pre-configured with **ESLint** and **Prettier** for consistent code style.

## 🛠️ Installation

```bash
$ pnpm install
```

## ▶️ Running the app

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## 📚 API Documentation

Start the server and navigate to:

> **http://localhost:3000/api/docs**

### Authentication
The API is protected by a mock authentication guard.
1.  Click the **Authorize** button in Swagger.
2.  Enter the API Key: `mock_token`.
3.  Click **Authorize**.

## 🏗️ Architecture Overview

The project follows a strict directory structure to maintain scalability:

```text
src/
├── auth/           # Authentication logic (Guards, Strategies)
├── config/         # Environment variables validation
├── health/         # Health checks
├── shared/         # Shared logic between modules
└── users/          # Users Module (DDD)
    ├── application/    # Use Cases (FindAll, FindById)
    ├── domain/         # Entities and Repository Interfaces
    ├── infrastructure/ # Implementation (Persistence, HTTP)
    └── presentation/   # Controllers, DTOs
```

## 🧪 Test

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is [MIT licensed](LICENSE).
