<div align="center">
  <img src="assets/logo.svg" alt="Docu-Forge Logo" width="400">

  # Docu-Forge

  **A powerful, scalable HTML-to-PDF conversion API.**

  [![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)
  [![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
  [![Express.js](https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white)](https://expressjs.com/)
  [![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
  [![Puppeteer](https://img.shields.io/badge/Puppeteer-40B5A4?logo=puppeteer&logoColor=white)](https://pptr.dev/)
  [![Stripe](https://img.shields.io/badge/Stripe-008CDD?logo=stripe&logoColor=white)](https://stripe.com/)
</div>

---

## 📖 Project Description

**Docu-Forge** is a robust SaaS backend built with Node.js and Express.js that provides an API for generating high-quality PDF documents from HTML. It uses Puppeteer under the hood for rendering and features user authentication, API key management, and a complete billing system integrated with Stripe.

Designed for developers, Docu-Forge allows seamless integration of PDF generation into any application while tracking usage and managing subscriptions.

## ✨ Key Features

- **HTML to PDF Conversion:** Generate beautiful, pixel-perfect PDFs from raw HTML strings or URLs using Puppeteer.
- **Secure Authentication:** User signup and login powered by JSON Web Tokens (JWT).
- **API Key Management:** Generate and manage API keys for programmatic access to the PDF generation endpoints.
- **Usage Tracking:** Monitors API usage on a per-user basis to enforce tier limits.
- **Stripe Billing Integration:** Full subscription management, checkout sessions, and webhook handling via Stripe.
- **Robust Storage:** Data persistence using MongoDB (via Mongoose).

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **PDF Generation:** Puppeteer
- **Authentication:** JWT (JSON Web Tokens), bcryptjs
- **Billing:** Stripe
- **Testing:** Jest, Supertest, mongodb-memory-server

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/en/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) (Local instance or MongoDB Atlas)
- A [Stripe](https://stripe.com/) account for billing features

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/faridhafizh/docu-forge.git
   cd docu-forge
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## ⚙️ Environment Variables Setup

Create a `.env` file in the root directory and configure the following variables:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB
MONGO_URI=mongodb://localhost:27017/docu-forge

# Authentication
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=30d

# Stripe Billing
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret
STRIPE_PRO_PRICE_ID=price_your_pro_tier_price_id
```

## 🏃 Running the App

**Development Mode:**
```bash
npm start
# or if you use nodemon
# npx nodemon server.js
```

**Run Tests:**
```bash
npm test
```

## 🌐 API Endpoints Overview

### Authentication (`/auth`)
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and receive JWT

### User Management (`/user`)
- `GET /user/me` - Get current user profile
- `POST /user/api-key` - Generate a new API key

### PDF Generation (`/api/v1`)
- `POST /api/v1/pdf/generate` - Generate PDF from HTML (Requires API Key or JWT)

### Billing (`/billing`)
- `POST /billing/checkout` - Create a Stripe checkout session
- `POST /billing/portal` - Create a Stripe customer portal session
- `POST /billing/webhook` - Stripe webhook handler (Raw body required)

---
*Developed with clean code and modern JavaScript (ES6+).*
