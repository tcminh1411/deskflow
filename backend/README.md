# DeskFlow Backend

REST API for DeskFlow, an internal IT helpdesk and ticket management system.

## Technology Stack

| Technology | Purpose |
|---|---|
| PHP 8.4 | Backend runtime |
| Laravel 13 | Application framework |
| MySQL 8.4 | Relational database |
| Laravel Sanctum | SPA authentication |
| Laravel Sail | Docker development environment |
| Mailpit | Local email testing |
| PHPUnit | Automated testing |
| Laravel Pint | Code formatting |

## Architecture

The backend follows Laravel's MVC conventions with additional
classes for business operations, authorization and API responses.

### Current structure

```text
app/
├── Enums/          Shared enumerations
├── Exceptions/     Business exceptions and API error handling
├── Http/           HTTP controllers
├── Models/         Eloquent models
├── Providers/      Service providers
└── Support/        Shared API response helpers
```

### Planned structure

```text
app/
├── Actions/        Business operations and transactions
├── Events/         Domain events
├── Http/
│   ├── Requests/   Input validation
│   └── Resources/  API resource transformation
├── Notifications/  Email and database notifications
└── Policies/       Resource authorization
```

## Getting Started

### Prerequisites

- PHP 8.4 with Laravel-required extensions
- Composer 2
- Docker with Docker Compose
- Git

### Installation

Clone the repository.

```bash
git clone https://github.com/tcminh1411/deskflow.git
cd deskflow/backend
```

Install dependencies and prepare the environment.

```bash
cp .env.example .env
composer install
php artisan key:generate
```

Start the development containers.

```bash
./vendor/bin/sail up -d
```

Wait until MySQL is healthy.

```bash
./vendor/bin/sail ps
```

Run database migrations.

```bash
./vendor/bin/sail artisan migrate
```

## Local Services

| Service | Address |
|---|---|
| Backend | http://localhost:8000 |
| Frontend (planned) | http://localhost:5174 |
| MySQL | 127.0.0.1:3308 |
| Mailpit | http://localhost:8026 |
| SMTP | 127.0.0.1:1026 |

Laravel connects to MySQL through the internal Docker network
using mysql:3306.

## API Endpoints

| Method | Endpoint | Authentication |
|---|---|---|
| GET | / | Public |
| GET | /up | Public |
| GET | /sanctum/csrf-cookie | Public |
| GET | /api/v1/me | Required |

## Authentication

The API is configured for Laravel Sanctum SPA authentication
using session cookies and CSRF protection.

The frontend must send credentials and the XSRF token with
applicable requests.

Login and logout endpoints are under development.

## API Response Format

### Successful response

```json
{
  "data": {
    "id": 1,
    "name": "Example User",
    "email": "user@example.com"
  }
}
```

### Error response

```json
{
  "code": "UNAUTHENTICATED",
  "message": "Vui lòng đăng nhập.",
  "errors": {}
}
```

## Error Codes

| HTTP | Code |
|---|---|
| 401 | UNAUTHENTICATED |
| 403 | FORBIDDEN |
| 404 | NOT_FOUND |
| 405 | METHOD_NOT_ALLOWED |
| 409 | CONFLICT |
| 419 | CSRF_TOKEN_MISMATCH |
| 422 | VALIDATION_ERROR |
| 429 | TOO_MANY_REQUESTS |
| 500 | INTERNAL_SERVER_ERROR |

## Testing

Run the complete test suite.

```bash
./vendor/bin/sail artisan test
```

Run individual test suites.

```bash
./vendor/bin/sail artisan test --filter=ApiStatusTest
./vendor/bin/sail artisan test --filter=ApiExceptionHandlerTest
./vendor/bin/sail artisan test --filter=ApiAuthenticationTest
```

Current test coverage includes:

- API availability and health checks
- Authentication requirements
- Authenticated profile responses
- CORS and preflight requests
- CSRF cookie initialization
- Exception response formatting
- Validation error details
- HTTP header preservation
- Internal error information protection

## Code Quality

Check code style.

```bash
./vendor/bin/sail pint --test
```

Automatically format code.

```bash
./vendor/bin/sail pint
```

## Useful Commands

```bash
# Start containers
./vendor/bin/sail up -d

# Stop containers
./vendor/bin/sail down

# List API routes
./vendor/bin/sail artisan route:list --path=api

# Clear application caches
./vendor/bin/sail artisan optimize:clear

# Check migration status
./vendor/bin/sail artisan migrate:status

# Start a queue worker
./vendor/bin/sail artisan queue:work
```

## Development Status

The backend infrastructure is configured.
Authentication workflows and ticket management features
are under development.
