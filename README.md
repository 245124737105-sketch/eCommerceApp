# E-Commerce Web Application

A modern, full-stack e-commerce web application built with React, TypeScript, Vite, and Node.js/Express.

## Features

### Frontend
- **Product Catalog**: Browse and search products with filtering by category
- **Shopping Cart**: Add, update, and manage items in your cart with persistent storage
- **User Authentication**: Login system with role-based access (Admin/User)
- **Checkout Flow**: Complete checkout process with address and payment information
- **Order Tracking**: View and track your orders
- **Admin Dashboard**: Manage products and inventory (admin only)
- **Responsive Design**: Mobile-friendly interface with modern styling

### Backend
- ✅ RESTful APIs for product management
- ✅ Order management and tracking
- ✅ User authentication with JWT tokens
- ✅ Role-based access control (Admin/User)
- In-memory data storage (ready for database integration)

## Tech Stack

### Frontend
- **React 18.2** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Router** - Routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **JWT** - Authentication
- **CORS** - Cross-origin resource sharing
- **Bcryptjs** - Password hashing

### Tools & Services
- Vite development server
- ES Module support
- CSS Modules and Global Styles

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   ├── ProductList.tsx
│   └── CartItem.tsx
├── pages/               # Page components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Cart.tsx
│   ├── Checkout.tsx
│   ├── Orders.tsx
│   └── Admin.tsx
├── store/              # Zustand stores
│   ├── authStore.ts
│   ├── cartStore.ts
│   └── productStore.ts
├── services/           # API services
│   └── api.ts
├── types/             # TypeScript types
│   └── index.ts
├── utils/             # Utility functions
│   └── helpers.ts
├── App.tsx            # Main app component
├── main.tsx           # Entry point
├── App.css
└── index.css
```

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

#### Frontend Setup
1. Install frontend dependencies:
```bash
npm install
```

2. Create a `.env.local` file (optional, already configured):
```
VITE_API_URL=http://localhost:5000/api
```

#### Backend Setup
1. Navigate to backend folder:
```bash
cd backend
```

2. Install backend dependencies:
```bash
npm install
```

3. `.env` file is already configured with:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

### Development

#### Run Frontend Only
```bash
npm run dev
```
Frontend runs at `http://localhost:5173`

#### Run Backend Only
```bash
cd backend
npm run dev
```
Backend runs at `http://localhost:5000`

#### Run Both (Recommended)
Open two terminal windows:

**Terminal 1 (Frontend):**
```bash
npm run dev
```

**Terminal 2 (Backend):**
```bash
cd backend
npm run dev
```

The frontend will automatically connect to the backend at `http://localhost:5000/api`

### Build

Build for production:
```bash
npm run build
```

### Preview

Preview the production build:
```bash
npm run preview
```

## Demo Credentials

For testing the login functionality (backend must be running):

**Admin Account:**
- **Email**: admin@example.com
- **Password**: password123

**User Account:**
- **Email**: user@example.com
- **Password**: password123

## Features Walkthrough

### Home Page
- Hero section with call-to-action
- Feature highlights
- Featured products grid

### Product Catalog
- Browse all products
- Filter by category
- Search functionality
- Product cards with pricing and ratings

### Shopping Cart
- Add items to cart
- Update quantities
- Remove items
- Cart summary with totals

### Checkout
- Shipping information form
- Payment information form
- Order summary
- Order placement

### Orders Page
- View order history
- Track order status
- Order details

### Admin Dashboard
- Add new products
- Manage product inventory
- Delete products
- View all products

## Authentication

The app uses a mock authentication system. For a production environment:
1. Replace mock API calls with real backend endpoints
2. Implement proper JWT token handling
3. Add secure password hashing
4. Implement refresh token rotation

## State Management

### Auth Store
- User information and authentication state
- Login/logout functionality
- Persistent storage using localStorage

### Cart Store
- Shopping cart items
- Add/remove/update cart items
- Calculate totals
- Persistent storage using localStorage

### Product Store
- Product list
- Filtering and search
- Loading and error states

## API Integration

The app is configured to connect to a backend API. Replace the mock data with real API calls:

```typescript
// services/api.ts
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

## Next Steps (Backend Implementation)

1. **Set up Node.js/Express server**
2. **Create REST API endpoints**
3. **Implement database (MongoDB/PostgreSQL)**
4. **Add user authentication**
5. **Create order management system**
6. **Deploy frontend and backend**

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning and commercial purposes.

## Support

For issues or questions, please create an issue in the repository.
