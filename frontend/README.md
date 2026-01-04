# Payment Gateway Admin Dashboard - Frontend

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
│   ├── components/      # Reusable UI components
│   │   └── ui/         # shadcn/ui components
│   ├── contexts/       # React contexts
│   ├── lib/            # Utilities and API client
│   ├── pages/          # Page components
│   ├── services/       # API service layers
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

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

ISC
