# Payment Gateway Admin Dashboard

> **🎥 Built LIVE in 2 Hours 30 Minutes!**  
> Watch the entire development process on YouTube: [Live Coding Session](https://youtube.com/live/uq0BpkuJmzY)

A production-ready **MERN stack** application for managing a payment gateway admin dashboard with comprehensive features including user management, retailer onboarding, payment processing, and analytics.

**This entire project was built from scratch in just 2.5 hours during a live YouTube stream!** Watch the recording to see how a full-stack payment gateway system can be developed efficiently using modern tools and best practices.

## 🚀 Features

### Core Features
- **Authentication & Authorization**: JWT-based with access and refresh tokens
- **Role-Based Access Control (RBAC)**: Admin, Retailer, Maintainer roles
- **User Management**: Full CRUD operations (Admin only)
- **Retailer Onboarding**: Manage retailer accounts and business details
- **Payment Management**: View, filter, and manage transactions
- **Analytics Dashboard**: Real-time charts and statistics
- **Terms & Conditions**: Version-controlled T&C management

### Security Features
- Password hashing with bcrypt (12 rounds)
- JWT token authentication with automatic refresh
- Role-based route protection
- Rate limiting
- Helmet security headers
- CORS protection
- Input validation with Joi
- Soft delete for data integrity

## 📦 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Joi
- **Logging**: Winston
- **Security**: Helmet, bcrypt, express-rate-limit

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Library**: shadcn/ui + Tailwind CSS
- **Charts**: Recharts
- **State Management**: TanStack Query (React Query)
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Icons**: Lucide React

## 📁 Monorepo Structure

This is a **monolithic repository** containing multiple interconnected projects. Each folder serves a specific purpose in the payment gateway ecosystem.

### 📂 Folder Overview

```
cwm-payment-gateway/
├── backend/                    # Express.js REST API server
├── frontend/                   # React admin dashboard
├── dropin-ui-sdk/             # Payment widget SDK for retailers
├── dummy-ecom-site/           # Demo e-commerce integration
└── README.md                  # This file
```

### 🔍 Detailed Folder Breakdown

#### 📦 **backend/** 
The core API server built with Node.js, Express, and MongoDB. Handles authentication, payment processing, retailer management, and analytics.

**Key Features:**
- JWT-based authentication with refresh tokens
- Role-based access control (Admin, Retailer, Maintainer)
- RESTful API endpoints for all operations
- MongoDB with Mongoose ODM
- Request validation and error handling
- Winston logging system

📖 **[Read backend/README.md](backend/README.md) for detailed setup and API documentation**

---

#### 🎨 **frontend/**
Modern React admin dashboard built with TypeScript, Vite, and Tailwind CSS. Provides a beautiful UI for managing the payment gateway.

**Key Features:**
- React 18 with TypeScript for type safety
- shadcn/ui components for modern UI
- TanStack Query for data management
- Recharts for analytics visualization
- Responsive design with Tailwind CSS
- Protected routes with role-based access

📖 **[Read frontend/README.md](frontend/README.md) for component structure and setup**

---

#### 💳 **dropin-ui-sdk/**
A lightweight JavaScript SDK that retailers can integrate into their websites to accept payments. Built with TypeScript and bundled for both NPM and CDN usage.

**Key Features:**
- Easy drop-in payment widget
- Customizable themes (light/dark mode)
- TypeScript support with type definitions
- Minimal dependencies
- CDN and NPM distribution
- Simple API for payment processing

📖 **[Read dropin-ui-sdk/README.md](dropin-ui-sdk/README.md) and [INTEGRATION_GUIDE.md](dropin-ui-sdk/INTEGRATION_GUIDE.md) for integration examples**

---

#### 🛒 **dummy-ecom-site/**
A demonstration e-commerce website showcasing how retailers can integrate the payment SDK into their existing applications.

**Key Features:**
- Sample product catalog
- Shopping cart functionality
- Integration example with the drop-in SDK
- Real payment flow demonstration

📖 **[Read dummy-ecom-site/README.md](dummy-ecom-site/README.md) for running the demo**

---

### 📋 Project Architecture

```
┌─────────────────┐
│  Dummy E-com    │  (Demo retailer website)
│     Site        │
└────────┬────────┘
         │ uses
         ↓
┌─────────────────┐
│  Drop-in UI     │  (Payment widget SDK)
│      SDK        │
└────────┬────────┘
         │ calls API
         ↓
┌─────────────────┐      ┌─────────────────┐
│    Backend      │◄─────┤    Frontend     │
│   (API Server)  │      │ (Admin Dashboard)│
└────────┬────────┘      └─────────────────┘
         │
         ↓
    [MongoDB]
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js v18 or higher
- MongoDB v5 or higher
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Update .env file with your configuration**
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/payment-gateway
   JWT_ACCESS_SECRET=your-super-secret-access-key
   JWT_REFRESH_SECRET=your-super-secret-refresh-key
   FRONTEND_URL=http://localhost:5173
   ```

5. **Start MongoDB**
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Or directly
   mongod
   ```

6. **Seed the database**
   ```bash
   npm run seed
   ```

7. **Start the backend server**
   ```bash
   npm run dev
   ```

   Backend will run on http://localhost:5000

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Update .env file**
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Frontend will run on http://localhost:5173

## 👤 Default User Credentials

After running the seed script, use these credentials to login:

### Admin Account
- **Email**: admin@paymentgateway.com
- **Password**: Admin@123
- **Access**: Full system access

### Maintainer Account
- **Email**: maintainer@paymentgateway.com
- **Password**: Maintainer@123
- **Access**: Retailer and payment management

### Retailer Accounts
- **Email**: retailer1@example.com
- **Password**: Retailer@123
- **Business**: TechStore Inc

- **Email**: retailer2@example.com
- **Password**: Retailer@123
- **Business**: Fashion Hub

- **Email**: retailer3@example.com
- **Password**: Retailer@123
- **Business**: Book World

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh-token` - Refresh access token
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### User Management (Admin Only)
- `GET /users` - Get all users
- `POST /users` - Create user
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Soft delete user
- `POST /users/:id/reset-password` - Reset password

### Retailer Management
- `GET /retailers` - Get all retailers
- `POST /retailers` - Create retailer
- `GET /retailers/me` - Get my retailer profile
- `GET /retailers/:id` - Get retailer by ID
- `PATCH /retailers/:id` - Update retailer
- `DELETE /retailers/:id` - Delete retailer
- `PATCH /retailers/:id/toggle-status` - Toggle status

### Payment Management
- `GET /payments` - Get all payments (with filters)
- `GET /payments/:id` - Get payment by ID
- `POST /payments` - Create payment
- `PATCH /payments/:id` - Update payment

### Analytics
- `GET /analytics/dashboard` - Dashboard statistics
- `GET /analytics/daily-trends` - Daily trends
- `GET /analytics/monthly-trends` - Monthly trends
- `GET /analytics/retailers` - Payments by retailer
- `GET /analytics/system` - System statistics

### Terms & Conditions
- `GET /terms/active` - Get active terms (Public)
- `GET /terms` - Get all terms
- `GET /terms/:id` - Get terms by ID
- `POST /terms` - Create terms
- `PATCH /terms/:id` - Update terms
- `DELETE /terms/:id` - Delete terms

## 🎯 User Roles & Permissions

### Admin
- Full system access
- User management (CRUD)
- Retailer management
- View all payments
- Terms & conditions management
- System analytics

### Retailer
- View personal dashboard
- View own payments only
- Payment filtering and search
- Personal analytics

### Maintainer
- Retailer management
- View all payments
- Payment management
- Limited admin capabilities

## 🔒 Security Best Practices

1. **Password Security**: Bcrypt hashing with 12 salt rounds
2. **JWT Tokens**: Separate access and refresh tokens
3. **Token Expiry**: 15 minutes for access, 7 days for refresh
4. **Rate Limiting**: 100 requests per 15 minutes per IP
5. **Input Validation**: Joi validation on all inputs
6. **CORS**: Configured for specific origin
7. **Helmet**: Security headers enabled
8. **Soft Delete**: Data preservation for audit trails

## 📊 Database Schema

### User Schema
- username, email, password (hashed)
- role (admin/retailer/maintainer)
- isActive, lastLoginAt
- timestamps, createdBy

### Retailer Schema
- name, userId, status
- businessDetails (nested)
- apiKey, commissionRate
- timestamps, createdBy

### Payment Schema
- retailerId, amount, currency
- status, cardHolderName, cardLast4Digits
- transactionId, paymentMethod
- timestamps

### Terms Schema
- title, description, version
- isActive, effectiveDate
- timestamps, createdBy

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Use production MongoDB URI
3. Configure strong JWT secrets
4. Enable HTTPS
5. Set up proper logging
6. Configure reverse proxy (nginx)

### Frontend Deployment
1. Build for production: `npm run build`
2. Serve static files from `dist/`
3. Configure environment variables
4. Enable HTTPS
5. Set up CDN for assets

## 📝 Scripts

### Backend
- `npm run dev` - Development mode with nodemon
- `npm start` - Production mode
- `npm run seed` - Seed database
- `npm run lint` - Run ESLint
- `npm run format` - Format with Prettier

### Frontend
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🧪 Testing

To test the application:

1. Start MongoDB
2. Run backend: `cd backend && npm run dev`
3. Run frontend: `cd frontend && npm run dev`
4. Login with provided credentials
5. Navigate through different features

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
brew services list

# Start MongoDB
brew services start mongodb-community
```

### Port Already in Use
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Module Not Found Errors
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🎥 Learn by Watching

Want to build this yourself? Watch the complete YouTube live stream where this entire project was coded in 2 hours 30 minutes:

**🔗 [Watch on YouTube](https://youtube.com/live/uq0BpkuJmzY)**

You'll learn:
- ✅ Setting up a MERN stack from scratch
- ✅ Building RESTful APIs with Express and MongoDB
- ✅ Creating a modern React dashboard with TypeScript
- ✅ Implementing JWT authentication and RBAC
- ✅ Building a payment SDK for third-party integration
- ✅ Real-time coding practices and problem-solving
- ✅ Project structure and best practices

## 👥 Contributing

This is a demonstration project built during a live stream. For production use:
1. Add comprehensive testing (Jest, Cypress)
2. Implement proper error tracking (Sentry)
3. Add API documentation (Swagger/OpenAPI)
4. Set up CI/CD pipelines
5. Add monitoring and alerting
6. Implement rate limiting per user
7. Add payment provider integration (Stripe, PayPal, etc.)

## 📧 Support

For issues or questions:
- 📺 Watch the YouTube live stream for context
- 📖 Read the individual README files in each folder
- 💬 Open an issue on GitHub

---

**Built with ❤️ during a live coding session**  
**Time: 2 hours 30 minutes | Stack: MERN | Watch: [YouTube Live](https://youtube.com/live/uq0BpkuJmzY)**
