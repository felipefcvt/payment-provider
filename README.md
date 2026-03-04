# 💳 Payment Provider Microservice

A production-ready Payment Gateway simulation built with **NestJS**, **Prisma ORM**, and **PostgreSQL**.

This project simulates a real-world payment provider, including:

* Forced approval and decline cards
* Luhn algorithm validation
* Fraud detection rules
* Artificial gateway delay
* Clean Architecture (DDD-inspired)
* Event-driven ready structure (RabbitMQ-ready)
* Unit tests
* Structured logging
* Global exception handling

---

## 🚀 Tech Stack

* **NestJS**
* **Prisma ORM**
* **PostgreSQL**
* **TypeScript**
* **class-validator**
* **Jest**
* **Docker**

---

## 🏗 Architecture

This project follows a **DDD-inspired Clean Architecture**:

```
Controller → Application Service → Domain → Repository → Prisma
```

### Layers

**Domain**

* Entities
* Value Objects (CardVO with Luhn validation)
* Enums

**Application**

* PaymentService (business orchestration)

**Infrastructure**

* Prisma implementation
* Repository implementation

**Contracts**

* EventPublisher interface (RabbitMQ-ready)

The project is designed to easily migrate from REST to an event-driven microservice.

---

## 📦 Features

### ✅ Payment Processing Endpoint

```
POST /payments
```

### Request Body

```json
{
  "cardNumber": "4111111111111111",
  "cardHolderName": "John Doe",
  "expirationDate": "12/30",
  "cvv": "123",
  "amount": 100,
  "orderId": "order-123"
}
```

---

## 🧠 Business Rules

### 🎯 Forced Cards

| Card Number      | Behavior |
| ---------------- | -------- |
| 4111111111111111 | APPROVED |
| 4000000000000000 | DECLINED |

---

### 🔎 Validations

* Luhn algorithm validation
* Expiration date validation
* CVV validation (3 or 4 digits)
* Amount must be > 0
* Card holder name required

---

### 🛡 Fraud Rules

* Amount > 10,000 → `DECLINED (suspected_fraud)`

---

### 📊 Possible Status

* `APPROVED`
* `DECLINED`
* `INVALID`
* `ERROR`

---

### ⏳ Gateway Simulation

Every transaction simulates a 1–2 second artificial delay to mimic real-world providers.

---

## 🗄 Database Schema (Prisma)

```prisma
model Payment {
  id               String   @id @default(uuid())
  orderId          String   @unique
  cardLast4Digits  String
  amount           Decimal
  status           PaymentStatus
  reason           String?
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
}
```

⚠️ The full card number is **never stored**.
Only the last 4 digits are persisted.

---

# ⚙️ Environment Variables

Create a `.env` file based on:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/payment_db?schema=public"
PORT=3000
```

---

# 🐳 Docker Setup (Recommended)

This project includes a PostgreSQL container for local development.

## docker-compose.yml

```yaml
services:
  postgres:
    image: postgres:16-alpine
    container_name: payment_database
    restart: always
    environment:
      POSTGRES_DB: payment_db
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

# 🚀 Quick Start (Full Setup – Recommended)

### 1️⃣ Start PostgreSQL container

```bash
docker-compose up -d
```

Wait a few seconds until the database is fully initialized.

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Generate Prisma client

```bash
npx prisma generate
```

---

### 4️⃣ Run database migrations

```bash
npx prisma migrate dev
```

---

### 5️⃣ Start application

```bash
npm run start:dev
```

Application runs at:

```
http://localhost:3000
```

---

# 🧪 Running Tests

```bash
npm run test
```

Includes:

* Forced approval test
* Forced decline test
* Fraud validation test

---

# 🔮 Event-Driven Ready

The project already includes:

```ts
interface EventPublisher {
  publish(event: string, payload: any): Promise<void>;
}
```

Currently implemented as a console publisher.

To integrate RabbitMQ:

* Replace `ConsoleEventPublisher`
* Implement RabbitMQ publisher
* Keep business logic unchanged

---

# 📈 Production-Ready Characteristics

* Clean separation of concerns
* SOLID principles
* No sensitive data persistence
* Prepared for microservices architecture
* Container-ready
* Scalable structure

---

# 🧩 Future Improvements

* Dockerfile for full containerization
* RabbitMQ integration
* Idempotency protection (orderId)
* Observability (OpenTelemetry)
* Rate limiting
* Refund endpoint
* Circuit breaker simulation
* Webhook callback simulation

---

# 📜 License

MIT

---

# 👨‍💻 Author

Built as a professional-grade payment provider simulation for microservices architecture and fintech studies.

---
