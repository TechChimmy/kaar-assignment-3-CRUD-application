# User Management CRUD API — Setup & Run Instructions (pnpm)

## Prerequisites
- Node.js v18 or higher (https://nodejs.org)
- pnpm installed globally

### Install pnpm (if not already installed)
```bash
npm install -g pnpm
```

---

## Setup Steps

### 1. Extract the zip
Unzip `user-crud-app.zip` and open the folder in your terminal:
```bash
cd user-crud-app
```

### 2. Install dependencies
```bash
pnpm install
```

### 3. Start the server

**Development mode (auto-restarts on file changes):**
```bash
pnpm dev
```

**Production mode:**
```bash
pnpm start
```

The server will start at: **http://localhost:3000**

---

## API Endpoints

| Method | Endpoint              | Auth Required | Description        |
|--------|-----------------------|---------------|--------------------|
| POST   | /api/users/login      | No            | Login & get token  |
| POST   | /api/users            | No            | Create a new user  |
| GET    | /api/users            | Yes           | Get all users      |
| GET    | /api/users/:id        | Yes           | Get user by ID     |
| PUT    | /api/users/:id        | Yes           | Update user        |
| DELETE | /api/users/:id        | Yes           | Delete user        |

---

## Testing with Postman

### Step 1 — Create a User (POST /api/users)
- Method: POST
- URL: `http://localhost:3000/api/users`
- Body (raw JSON):
```json
{
  "username": "John Doe",
  "useremail": "john@example.com",
  "password": "password123",
  "address": "123 Main St, Chennai",
  "mobile": "9876543210"
}
```

### Step 2 — Login (POST /api/users/login)
- Method: POST
- URL: `http://localhost:3000/api/users/login`
- Body (raw JSON):
```json
{
  "useremail": "john@example.com",
  "password": "password123"
}
```
- Copy the `token` from the response.

### Step 3 — Use Token for Protected Routes
For all GET, PUT, DELETE requests:
- Go to **Headers** tab in Postman
- Add: `Authorization` → `Bearer <your_token_here>`

### Step 4 — Get All Users (GET /api/users)
- Method: GET
- URL: `http://localhost:3000/api/users`
- Header: `Authorization: Bearer <token>`

### Step 5 — Get User By ID (GET /api/users/:id)
- Method: GET
- URL: `http://localhost:3000/api/users/<user_id>`
- Header: `Authorization: Bearer <token>`

### Step 6 — Update User (PUT /api/users/:id)
- Method: PUT
- URL: `http://localhost:3000/api/users/<user_id>`
- Header: `Authorization: Bearer <token>`
- Body (raw JSON — include only fields to update):
```json
{
  "username": "John Updated",
  "address": "456 New Street, Mumbai"
}
```

### Step 7 — Delete User (DELETE /api/users/:id)
- Method: DELETE
- URL: `http://localhost:3000/api/users/<user_id>`
- Header: `Authorization: Bearer <token>`

### Step 8 — Test Unauthorized Access
- Make any protected request WITHOUT the Authorization header
- Expected response: 401 Unauthorized

### Step 9 — Test Invalid Token
- Add header: `Authorization: Bearer invalidtoken123`
- Expected response: 401 Invalid or expired token

---

## HTTP Status Codes

| Case         | Status Code |
|--------------|-------------|
| Success      | 200         |
| Created      | 201         |
| Bad Request  | 400         |
| Unauthorized | 401         |
| Not Found    | 404         |
| Server Error | 500         |

---

## Project Structure

```
user-crud-app/
├── server.js                    # Entry point
├── package.json
├── model/
│   └── user.json                # Mock database (JSON file)
├── controllers/
│   └── userController.js        # Business logic
├── routes/
│   └── userRoutes.js            # Route definitions
├── middleware/
│   ├── authMiddleware.js        # JWT verification
│   └── loggerMiddleware.js      # Request logging
└── config/
    └── jwtConfig.js             # JWT secret & expiry config
```

---

## Notes
- Data is stored in `model/user.json` and persists across restarts.
- The JWT secret key is in `config/jwtConfig.js` — change it before deploying to production.
- Token expires in **1 hour**.
