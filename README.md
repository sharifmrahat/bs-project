# 🧠 Brain Link

**Brain Link** is a backend service built with **Node.js**, **Express**, **Prisma**, and **PostgreSQL**. It provides core functionality for user authentication, subscription management, and payment tracking.

---

## 🚀 Features

- 🔐 **User Authentication** (Signup/Login using JWT)
- 🧾 **Plan Management** (Create/View/Update/Delete Plans)
- 🧭 **Subscription Management** (Link users to plans with status, billing)
- 💳 **Payment Tracking** (Logs transactions related to subscriptions)
- 🧪 Input Validation using **Zod**
- 🌐 REST API using **Express**
- 🗃️ PostgreSQL with **Prisma ORM**

---

## 📦 Installation & Setup

```
git clone https://github.com/BrainStation23HR/Node_Sharif.git
cd brain-link
npm install

```

## Environment Variables

```
PORT=5000
DATABASE_URL=your-postgres-url
DIRECT_URL=your-direct-postgres-url # Optional for Prisma migration
BCRYPT_SALT_ROUNDS=
JWT_SECRET_ACCESS=
JWT_SECRET_EXPIRY=
NODEMAILER_EMAIL=
NODEMAILER_PASS=

```

## Prisma Setup

```
npx prisma generate
npx prisma migrate dev --name init
```

## Run Project

```
npm run dev

```

## API Endpoints

-

## POSTMAN API Docs

- https://www.postman.com/restless-shuttle-782020/brain-link/overview

### Auth

- POST /api/v1/auth/signup - User registration
- POST /api/v1/auth/login - User login (returns JWT)

### User

- GET /api/v1/users - Get all users

- GET /api/v1/users/:id - Get a specific user

- PATCH /api/v1/users/:id - Update user info

- DELETE /api/v1/users/:id - Delete user

### Plans

- GET /api/v1/plans - Get all plans

- GET /api/v1/plans/:id - Get a specific plan

- POST /api/v1/plans - Create a plan

- PATCH /api/v1/plans/:id - Update a plan

- DELETE /api/v1/plans/:id - Delete a plan

### Subscriptions

- GET /api/v1/subscriptions - List subscriptions

- GET /api/v1/subscriptions/:id - Get subscription

- POST /api/v1/subscriptions - Subscribe to a plan

- PATCH /api/v1/subscriptions/:id - Update subscription

- DELETE /api/v1/subscriptions/:id - Cancel subscription

### Payments (Planned)

- GET /api/v1/payments - List all payments

- POST /api/v1/payments - Record a payment

- GET /api/v1/payments/:id - Get a payment

## ✅ Features

- ✅ Role-based access control

- ✅ JWT-based authentication

- ✅ Modular route structure

- ✅ Schema validation with Zod

- ✅ Centralized error handling

- ✅ Prisma with PostgreSQL (works with Supabase)

- ✅ Scalable project layout

## Admin Credentials

```
email: rahat@gmail.com
password: rahat1234

```

## DATABASE URI (Confidential)

```
postgresql://postgres.sawgzaknuyhubfpsoqxa:GytVAKLCTtFZADN8@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres
```
