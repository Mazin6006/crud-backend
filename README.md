# Basic Node.js CRUD API

This is a simple Express project for interview practice. It uses in-memory storage, so the data resets every time the server restarts.

## Folder Structure

```text
src/
  controllers/
    userController.js
  routes/
    userRoutes.js
  server.js
```

## Install

```bash
npm install
```

## Run

```bash
npm start
```

For development with auto-restart on file changes:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Meaning |
| --- | --- | --- |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get one user |
| POST | `/api/users` | Create a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

## Example Requests

Create user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'
```

Update user:

```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name"}'
```

Delete user:

```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## Interview Explanation

- `server.js` creates the Express app and connects routes.
- `routes/userRoutes.js` defines API URLs and maps them to controller functions.
- `controllers/userController.js` contains the CRUD logic.
- The `users` array acts like a temporary database.
- This project does not use MongoDB or SQL because it is meant to be basic.
