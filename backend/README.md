# E-Commerce Backend API

Node.js/Express backend for the e-commerce application.

## Features

- **Authentication**: Login, signup with JWT tokens
- **Products**: Get all products, filter by category, search
- **Orders**: Create orders, track order status
- **Admin Dashboard**: Manage products and orders (admin only)

## Setup

### Install Dependencies

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file (already provided) with:
```
PORT=5000
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/logout` - Logout

### Products
- `GET /api/products` - Get all products (supports ?category and ?search queries)
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PATCH /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `POST /api/orders` - Create new order (requires auth)
- `GET /api/orders` - Get user's orders (requires auth)
- `GET /api/orders/:id` - Get order by ID (requires auth)
- `PATCH /api/orders/:id` - Update order (admin only)
- `GET /api/orders/admin/all` - Get all orders (admin only)

## Test Credentials

Use these credentials to test login:

**Admin:**
- Email: `admin@example.com`
- Password: `password123`

**Regular User:**
- Email: `user@example.com`
- Password: `password123`

## Default Products

The backend includes 6 sample products:
1. Wireless Headphones ($79.99)
2. USB-C Cable ($12.99)
3. Phone Stand ($19.99)
4. Smart Watch ($199.99)
5. Portable Charger ($34.99)
6. Screen Protector ($9.99)

## Data Storage

Currently using in-memory storage (data resets on server restart). To add persistent storage:

1. Install MongoDB or PostgreSQL
2. Create database models in `/models`
3. Replace in-memory operations in controllers with database queries

## CORS

CORS is enabled for all origins. Update in `server.js` for production:

```javascript
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true
}));
```
