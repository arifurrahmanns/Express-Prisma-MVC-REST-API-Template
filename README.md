# Express + Prisma MVC REST API Template

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-4.x-blue)](https://www.prisma.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A clean **MVC (Model-View-Controller)** structure for building REST APIs using **Express.js** and **Prisma ORM**.  
Inspired by Laravel's architecture, it separates concerns into models, services, controllers, middleware, and routes.

---

## 📂 Project Structure


```bash
project/
├── prisma/                 # Prisma schema & migrations
│   └── schema.prisma
├── src/
│   ├── config/             # Prisma client setup
│   │   └── db.ts
│   ├── middleware/         # Middlewares
│   │   └── authMiddleware.ts
│   ├── models/             # (Optional) TS types or helpers
│   │   └── user.model.ts
│   ├── services/           # Business logic
│   │   └── user.service.ts
│   ├── controllers/        # Route handlers
│   │   └── user.controller.ts
│   ├── routes/             # API routes
│   │   └── user.routes.ts
│   ├── app.ts              # Express app setup
│   └── server.ts           # Server entry point
├── package.json
└── tsconfig.json
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**  
   ```bash
   git clone git@github.com:arifurrahmanns/Express-Prisma-MVC-REST-API-Template.git
   cd Express-Prisma-MVC-REST-API-Template
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Environment variables** – create a `.env` file:  
   ```env
   # MySQL Database connection
   DATABASE_URL="mysql://root:@localhost:3306/test"

   # App
   PORT=4000
   NODE_ENV=development
   ```

---

## 🛠 Prisma Setup

Update your **Prisma schema** (`prisma/schema.prisma`):

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

model User {
  id        Int      @id @default(autoincrement())
  name      String
  email     String   @unique
  createdAt DateTime @default(now())
}
```

Run migration & generate client:  
```bash
npx prisma migrate dev --name init
npx prisma generate
```

Open **Prisma Studio** (optional):  
```bash
npx prisma studio
```

---

## 📡 API Endpoints

### 👤 Users

#### ➕ Create User
```http
POST /api/users
Content-Type: application/json

{
  "name": "Arif",
  "email": "arif@example.com"
}
```

#### 📋 Get All Users *(Authorization required)*
```http
GET /api/users
Authorization: Bearer <token>
```

#### 🔍 Get User by ID
```http
GET /api/users/:id
```

---

## 🔑 Middleware

- `authMiddleware.ts` checks for an `Authorization` header.  
- Replace this with **JWT validation**, **API key logic**, or **OAuth** depending on your project.

---

## 📝 NPM Scripts

```json
"scripts": {
  "dev": "nodemon",
  "build": "tsc",
  "start": "node dist/server.js"
}
```

- `npm run dev` → start in development mode (with hot reload 🔥)  
- `npm run build` → compile TypeScript to `dist/`  
- `npm start` → run the production build 🚀  

---

## 🧩 Next Steps (Ideas to Extend)

- 🔐 Add authentication (JWT / OAuth)  
- ✅ Implement request validation (Zod / Joi)  
- 📝 Logging (Winston / Pino)  
- 🧪 Write tests (Jest / Supertest)  
- 🌱 Add seeders & factories for dummy data  

---

## 📜 License

This project is licensed under the **MIT License**.  
Feel free to use, modify, and share! ✨