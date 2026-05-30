// In-memory data store
export let users = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@example.com',
    password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/T1a', // hashed 'password123'
    role: 'admin'
  },
  {
    id: '2',
    username: 'user',
    email: 'user@example.com',
    password: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/T1a', // hashed 'password123'
    role: 'user'
  }
];

export let products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300x200?text=Wireless+Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    stock: 50
  },
  {
    id: '2',
    name: 'USB-C Cable',
    price: 12.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/300x200?text=USB-C+Cable',
    description: 'Durable USB-C charging cable',
    stock: 200
  },
  {
    id: '3',
    name: 'Phone Stand',
    price: 19.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/300x200?text=Phone+Stand',
    description: 'Adjustable phone stand for any device',
    stock: 100
  },
  {
    id: '4',
    name: 'Smart Watch',
    price: 199.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300x200?text=Smart+Watch',
    description: 'Advanced fitness tracking smartwatch',
    stock: 30
  },
  {
    id: '5',
    name: 'Portable Charger',
    price: 34.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300x200?text=Portable+Charger',
    description: '20000mAh portable power bank',
    stock: 75
  },
  {
    id: '6',
    name: 'Screen Protector',
    price: 9.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/300x200?text=Screen+Protector',
    description: 'Tempered glass screen protector',
    stock: 300
  }
];

export let orders = [
  {
    id: 'ORD001',
    userId: '1',
    items: [
      { id: '1', name: 'Wireless Headphones', price: 79.99, quantity: 1 }
    ],
    totalAmount: 79.99,
    status: 'completed',
    shippingAddress: {
      fullName: 'Admin User',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'card',
    createdAt: new Date('2026-05-20')
  }
];

// Helper functions
export function generateId() {
  return Math.random().toString(36).substr(2, 9);
}

export function generateOrderId() {
  return 'ORD' + Date.now().toString().slice(-6);
}
