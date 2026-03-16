# API Reference — PracticeJavaSpringReactJS

Base URL: `http://localhost:8080`

All endpoints in this project are under `/api`.

## Authentication

### Register
- Method: `POST`
- URL: `/api/auth/register`
- Description: Register a new user.
- Request JSON body:

```json
{
  "username": "alice",
  "email": "alice@example.com",
  "password": "secret"
}
```

- Successful response: `201 Created`

```json
{
  "token": "<uuid>",
  "username": "alice",
  "email": "alice@example.com"
}
```

- Errors: `400 Bad Request` (missing fields), `409 Conflict` (username/email exists)

Curl example:

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","email":"alice@example.com","password":"secret"}'
```

### Login
- Method: `POST`
- URL: `/api/auth/login`
- Description: Authenticate and receive a token (currently a UUID placeholder response in this project).
- Request JSON body:

```json
{
  "username": "alice",
  "password": "secret"
}
```

- Successful response: `200 OK`

```json
{
  "token": "<uuid>",
  "username": "alice",
  "email": "alice@example.com"
}
```

Curl example:

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"secret"}'
```

## Employee (CRUD)

All employee endpoints are under `/api/main/employee`.

### Create Employee
- Method: `POST`
- URL: `/api/main/employee`
- Body:

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com"
}
```

- Response: `200 OK` (returns created employee with `id`)

Curl example:

```bash
curl -X POST http://localhost:8080/api/main/employee \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john.doe@example.com"}'
```

### List Employees
- Method: `GET`
- URL: `/api/main/employee`
- Response: `200 OK` — JSON array of `Employee` objects

Curl example:

```bash
curl http://localhost:8080/api/main/employee
```

### Get Employee by ID
- Method: `GET`
- URL: `/api/main/employee/{id}`
- Response: `200 OK` or `404 Not Found` with JSON error

Example error response:

```json
{ "error message": "Could not found Employee with id 42" }
```

Curl example:

```bash
curl http://localhost:8080/api/main/employee/1
```

### Update Employee
- Method: `PUT`
- URL: `/api/main/employee/{id}`
- Body (example):

```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane.smith@example.com"
}
```

Curl example:

```bash
curl -X PUT http://localhost:8080/api/main/employee/1 \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Jane","lastName":"Smith","email":"jane.smith@example.com"}'
```

### Delete Employee
- Method: `DELETE`
- URL: `/api/main/employee/{id}`
- Response: `200 OK` (plain text success message) or `404 Not Found`

Curl example:

```bash
curl -X DELETE http://localhost:8080/api/main/employee/1
```

## Notes
- CORS: controllers include `@CrossOrigin(origins = "http://localhost:3000")` to allow the React client.
- Security: `SecurityConfig` permits `POST /api/auth/**` and `/api/main/**` to all; other endpoints require authentication.
- OpenAPI spec is available at `server/src/main/resources/openapi.yaml` (or move it into `resources/static/` to serve at `/openapi.yaml`).
