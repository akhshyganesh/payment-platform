# Payment Gateway Admin Dashboard - Backend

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
│   ├── config/         # Configuration files
│   ├── controllers/    # Request handlers
│   ├── middlewares/    # Custom middleware
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── utils/          # Utility functions
│   ├── validations/    # Request validation schemas
│   ├── scripts/        # Database seed scripts
│   └── server.js       # Application entry point
├── logs/               # Log files
├── .env.example        # Environment variables example
├── package.json
└── README.md
```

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

ISC
