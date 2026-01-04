# Payment Gateway Admin Dashboard - Frontend

> **🎥 Part of a 2.5-hour Live Coding Session!**  
> Watch the full build: [YouTube Live Stream](https://youtube.com/live/uq0BpkuJmzY)

Production-ready React frontend for Payment Gateway Admin Dashboard built with Vite, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **Lucide React** - Icons

## Features

- 🔐 Secure authentication with JWT
- 📊 Interactive analytics dashboard
- 💳 Payment management with filters
- 👥 User and retailer management
- 📱 Responsive design
- 🎨 Modern UI with shadcn/ui
- 🔄 Auto token refresh
- 🎯 Role-based access control
- 📈 Real-time charts and statistics

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Layout.tsx       # Main layout wrapper with sidebar
│   │   ├── ProtectedRoute.tsx  # Route guard for authentication
│   │   └── ui/              # shadcn/ui component library
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── data-table.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── select.tsx
│   │       ├── table.tsx
│   │       └── ... (other UI components)
│   │
│   ├── contexts/            # React Context providers
│   │   └── AuthContext.tsx  # Authentication state management
│   │
│   ├── lib/                 # Utility libraries
│   │   ├── api.ts           # Axios instance with interceptors
│   │   └── utils.ts         # Helper functions (cn, formatters)
│   │
│   ├── pages/               # Page-level components (routes)
│   │   ├── ApiKeysPage.tsx  # API key management (Retailer)
│   │   ├── DashboardPage.tsx  # Analytics dashboard
│   │   ├── LoginPage.tsx    # Login form
│   │   ├── PaymentsPage.tsx  # Payment transactions list
│   │   ├── RetailerRegistrationPage.tsx  # Retailer onboarding
│   │   ├── RetailersPage.tsx  # Retailer management
│   │   ├── TermsPage.tsx    # Terms & conditions
│   │   └── UsersPage.tsx    # User management (Admin only)
│   │
│   ├── services/            # API service layer
│   │   ├── analytics.service.ts  # Dashboard & analytics API
│   │   ├── auth.service.ts       # Authentication API
│   │   ├── payment.service.ts    # Payment operations API
│   │   ├── retailer.service.ts   # Retailer management API
│   │   ├── terms.service.ts      # Terms & conditions API
│   │   └── user.service.ts       # User management API
│   │
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts         # All interfaces and types
│   │
│   ├── App.tsx              # Main app component with routing
│   ├── main.tsx             # Application entry point
│   ├── index.css            # Global styles & Tailwind imports
│   └── vite-env.d.ts        # Vite type definitions
│
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
├── tsconfig.node.json       # TypeScript config for Vite
├── vite.config.ts           # Vite build configuration
├── postcss.config.js        # PostCSS configuration
└── README.md
```

### 📂 Folder Purpose Breakdown

| Folder | Purpose |
|--------|---------|
| **components/** | Reusable UI components and layout wrappers |
| **components/ui/** | shadcn/ui component library (buttons, forms, dialogs, etc.) |
| **contexts/** | Global state management with React Context |
| **lib/** | Axios client, utilities, and helper functions |
| **pages/** | Route-level page components |
| **services/** | API communication layer (all backend calls) |
| **types/** | TypeScript interfaces for type safety |

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file**
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The app will start on `http://localhost:5173`

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features by Role

### Admin
- Full dashboard access
- User management (CRUD)
- Retailer management
- All payments view
- Terms & conditions management
- System analytics

### Retailer
- Personal dashboard
- Own payments view
- Payment filters
- Analytics for own transactions

### Maintainer
- Dashboard access
- All payments view
- Retailer management
- Limited admin capabilities

## Key Pages

### Dashboard
- Revenue statistics
- Success rate metrics
- Payment trends (daily/monthly)
- Status breakdown charts
- Recent activity

### Payments
- Paginated payment table
- Status filters
- Search functionality
- Masked card details
- Transaction details

### Users (Admin Only)
- User list with pagination
- Create/edit users
- Role assignment
- Password reset
- Activate/deactivate

### Retailers (Admin/Maintainer)
- Retailer list
- Onboarding new retailers
- Business details management
- Status toggle

## API Integration

The frontend uses Axios with interceptors for:
- Automatic token injection
- Token refresh on 401
- Error handling
- Request/response logging

## State Management

- **TanStack Query** for server state
- **React Context** for auth state
- **React Router** for navigation state

## Styling

Built with Tailwind CSS and shadcn/ui components:
- Responsive design
- Dark mode support (via Tailwind)
- Consistent design system
- Accessible components

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Environment Variables

- `VITE_API_URL` - Backend API base URL

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - See the [LICENSE](../LICENSE) file in the root directory.

---

**🎬 This frontend was built live in ~60 minutes!**  
Watch the recording: [YouTube Live Coding Session](https://youtube.com/live/uq0BpkuJmzY)
