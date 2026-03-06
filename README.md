# Contact Management API

A robust Node.js backend REST API for managing users and their personal contacts. Built with modern backend architectural patterns, strongly-typed database models, and secure Role-Based Access Control (RBAC).

## 🚀 Technologies Used
* **Runtime**: Node.js
* **Framework**: Express.js
* **Database**: PostgreSQL
* **ORM**: Prisma (Version 5)
* **Authentication**: JSON Web Tokens (JWT) & bcryptjs
* **Security**: Helmet, CORS
* **Validation**: express-validator

## 📁 Architecture & Patterns
This project follows enterprise separation of concerns:
* **`controllers/`**: House the core business logic.
* **`routes/`**: Define API endpoints and attach middleware chains.
* **`middleware/`**: Handle cross-cutting concerns (Auth tokens, RBAC, Error Handling).
* **`validators/`**: Ensure incoming payload integrity.
* **`utils/`**: Reusable helper functions.
* **`prisma/`**: Database schema and migrations.

## 🛠️ Setup Instructions

### 1. Prerequisites
* Node.js installed
* PostgreSQL database server running locally or hosted

### 2. Installation
Clone the repository, then install dependencies:
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add the following:
```env
PORT=5000
DATABASE_URL="postgresql://<USER>:<PASSWORD>@localhost:5432/<YOUR_DB_NAME>?schema=public"
JWT_SECRET="your_super_secret_jwt_string_here"
NODE_ENV="development"
```

### 4. Database Initialization
Run the Prisma migrations to create the tables in your PostgreSQL database:
```bash
npx prisma migrate dev
```

### 5. Running the Application
**Development Mode (auto-restarts):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

---

## 📡 API Endpoints

### User Authentication (`/api/auth`)
* `POST /register` - Register a new user (`name`, `email`, `password`)
* `POST /login` - Authenticate an existing user (`email`, `password`)

### Contact Management (`/api/contacts`)
*Requires valid JWT `Bearer` token in Authorization header.*
* `GET /` - Retrieve all contacts belonging to the logged-in user
* `POST /` - Create a new contact (`name` required. Optional: `email`, `phone`, `company`)
* `PUT /:id` - Update an existing contact
* `DELETE /:id` - Delete an existing contact

### Role Administration (`/api/roles`)
*Requires valid JWT `Bearer` token AND user role of `ADMIN`.*
* `GET /users` - View all users and their roles
* `PUT /user/:id` - Promote/Demote a user (`role`: "ADMIN" | "USER")

---

## 🛡️ Security Features
* **Password Hashing:** Passwords are never stored in plain text.
* **JWT Protection:** Routes are protected with signed tokens expiring in 30 days.
* **RBAC:** Advanced logic guaranteeing regular Users cannot access Admin routes.
* **Ownership Enforcement:** Users can only Update/Delete contacts that belong to *their* `userId`.
* **Input Validation:** Blocks maliciously formed data before hitting the database.

