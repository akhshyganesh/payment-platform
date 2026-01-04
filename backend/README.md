# Payment Gateway Admin Dashboard - Backend

> **🎥 Part of a 2.5-hour Live Coding Session!**  
> Watch the full build: [YouTube Live Stream](https://youtube.com/live/uq0BpkuJmzY)

Production-ready backend API for Payment Gateway Admin Dashboard built with Node.js, Express, and MongoDB.

## Tech Stack

- **Node.js** & **Express.js** - Server framework
- **MongoDB** & **Mongoose** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Joi** - Request validation
- **Winston** - Logging
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing

## Features

- 🔐 JWT-based authentication with refresh tokens
- 👥 Role-based access control (Admin, Retailer, Maintainer)
- 📊 Analytics and dashboard statistics
- 💳 Payment management
- 🏪 Retailer onboarding and management
- 📜 Terms & conditions management
- 🔒 Secure password hashing
- ✅ Request validation
- 📝 Comprehensive logging
- 🛡️ Security best practices

## Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.js      # MongoDB connection setup
│   │   └── jwt.js           # JWT configuration
│   │
│   ├── controllers/         # Request handlers (business logic entry points)
│   │   ├── analytics.controller.js
│   │   ├── auth.controller.js
│   │   ├── payment.controller.js
│   │   ├── retailer.controller.js
│   │   ├── terms.controller.js
│   │   └── user.controller.js
│   │
│   ├── middlewares/         # Custom Express middlewares
│   │   ├── auth.js          # JWT authentication & role-based authorization
│   │   └── errorHandler.js  # Centralized error handling
│   │
│   ├── models/              # Mongoose data models (schemas)
│   │   ├── Payment.js       # Payment transactions model
│   │   ├── Retailer.js      # Retailer/merchant model
│   │   ├── Terms.js         # Terms & conditions model
│   │   └── User.js          # User authentication model
│   │
│   ├── routes/              # API route definitions
│   │   ├── analytics.routes.js
│   │   ├── auth.routes.js
│   │   ├── payment.routes.js
│   │   ├── retailer.routes.js
│   │   ├── sdk.routes.js    # Public SDK endpoints
│   │   ├── terms.routes.js
│   │   └── user.routes.js
│   │
│   ├── services/            # Business logic layer
│   │   ├── analytics.service.js  # Dashboard statistics & trends
│   │   ├── auth.service.js       # Authentication logic
│   │   ├── payment.service.js    # Payment processing
│   │   ├── retailer.service.js   # Retailer management
│   │   ├── terms.service.js      # T&C management
│   │   └── user.service.js       # User management
│   │
│   ├── utils/               # Utility functions
│   │   ├── AppError.js      # Custom error class
│   │   └── logger.js        # Winston logger configuration
│   │
│   ├── validations/         # Joi validation schemas
│   │   ├── auth.validation.js
│   │   ├── payment.validation.js
│   │   ├── registration.validation.js
│   │   ├── retailer.validation.js
│   │   ├── terms.validation.js
│   │   └── user.validation.js
│   │
│   ├── scripts/             # Database utilities
│   │   └── seed.js          # Seed initial data (users, retailers, payments)
│   │
│   └── server.js            # Application entry point
│
├── logs/                    # Winston log files
│   ├── error.log            # Error-level logs
│   └── combined.log         # All logs
│
├── .env.example             # Environment variables template
├── package.json
└── README.md
```

### 📂 Folder Purpose Breakdown

| Folder | Purpose |
|--------|---------|
| **config/** | Database connections and JWT settings |
| **controllers/** | Handle HTTP requests, call services, return responses |
| **middlewares/** | Authentication, authorization, and error handling |
| **models/** | MongoDB schemas and data validation |
| **routes/** | Define API endpoints and route handlers |
| **services/** | Core business logic, isolated from HTTP layer |
| **utils/** | Helper functions, error classes, logging |
| **validations/** | Input validation rules using Joi |
| **scripts/** | Database seeding and maintenance scripts |
| **logs/** | Application logs (not committed to git) |

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file with your configuration**
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/payment-gateway
   JWT_ACCESS_SECRET=your-secret-key
   JWT_REFRESH_SECRET=your-refresh-secret-key
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start MongoDB**
   ```bash
   # Using Homebrew on macOS
   brew services start mongodb-community
   
   # Or using mongod directly
   mongod
   ```

6. **Seed the database**
   ```bash
   npm run seed
   ```

7. **Start the development server**
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh-token` - Refresh access token
- `POST /api/v1/auth/logout` - Logout user
- `GET /api/v1/auth/me` - Get current user

### Users (Admin only)
- `GET /api/v1/users` - Get all users
- `POST /api/v1/users` - Create user
- `GET /api/v1/users/:id` - Get user by ID
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user (soft delete)
- `POST /api/v1/users/:id/reset-password` - Reset user password

### Retailers
- `GET /api/v1/retailers` - Get all retailers (Admin/Maintainer)
- `POST /api/v1/retailers` - Create retailer (Admin/Maintainer)
- `GET /api/v1/retailers/me` - Get my retailer profile (Retailer)
- `GET /api/v1/retailers/:id` - Get retailer by ID
- `PATCH /api/v1/retailers/:id` - Update retailer
- `DELETE /api/v1/retailers/:id` - Delete retailer
- `PATCH /api/v1/retailers/:id/toggle-status` - Toggle retailer status

### Payments
- `GET /api/v1/payments` - Get all payments (filtered by role)
- `GET /api/v1/payments/:id` - Get payment by ID
- `POST /api/v1/payments` - Create payment (Admin/Maintainer)
- `PATCH /api/v1/payments/:id` - Update payment (Admin/Maintainer)

### Analytics
- `GET /api/v1/analytics/dashboard` - Get dashboard statistics
- `GET /api/v1/analytics/daily-trends` - Get daily payment trends
- `GET /api/v1/analytics/monthly-trends` - Get monthly payment trends
- `GET /api/v1/analytics/retailers` - Get payments by retailer (Admin/Maintainer)
- `GET /api/v1/analytics/system` - Get system statistics (Admin)

### Terms & Conditions
- `GET /api/v1/terms/active` - Get active terms (Public)
- `GET /api/v1/terms` - Get all terms
- `GET /api/v1/terms/:id` - Get terms by ID
- `POST /api/v1/terms` - Create terms (Admin)
- `PATCH /api/v1/terms/:id` - Update terms (Admin)
- `DELETE /api/v1/terms/:id` - Delete terms (Admin)

## Default Credentials

After running the seed script, use these credentials:

**Admin:**
- Email: admin@paymentgateway.com
- Password: Admin@123

**Maintainer:**
- Email: maintainer@paymentgateway.com
- Password: Maintainer@123

**Retailers:**
- Email: retailer1@example.com
- Password: Retailer@123

## Scripts

- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm run seed` - Seed database with sample data
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Security Features

- Password hashing with bcrypt (12 rounds)
- JWT token authentication
- Refresh token rotation
- Rate limiting
- Helmet security headers
- CORS protection
- Request validation
- Soft delete for data integrity

## Error Handling

The API uses centralized error handling with custom error classes:
- Operational errors (400-499)
- Server errors (500-599)
- Development vs Production error responses

## Logging

Winston logger configured with:
- File logging (error.log, combined.log)
- Console logging in development
- Structured JSON logs
- Timestamp and service metadata

## License

MIT License - See the [LICENSE](../LICENSE) file in the root directory.

---

**🎬 This backend was built live in ~90 minutes!**  
Watch the recording: [YouTube Live Coding Session](https://youtube.com/live/uq0BpkuJmzY)
