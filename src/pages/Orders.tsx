import React from 'react';
import { useAuthStore } from '../store/authStore';
import { Package, MapPin, Calendar, Truck } from 'lucide-react';
import './Orders.css';

interface MockOrder {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  items: number;
}

export const Orders: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();

  // Mock orders data
  const mockOrders: MockOrder[] = [
    {
      id: 'ORD-001',
      date: '2024-01-15',
      total: 299.99,
      status: 'delivered',
      items: 3,
    },
    {
      id: 'ORD-002',
      date: '2024-01-20',
      total: 149.99,
      status: 'shipped',
      items: 1,
    },
    {
      id: 'ORD-003',
      date: '2024-01-25',
      total: 89.99,
      status: 'processing',
      items: 2,
    },
  ];

  if (!isAuthenticated) {
    return (
      <div className="orders-page">
        <div className="auth-required">
          <h2>Please login to view your orders</h2>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <Package size={20} />;
      case 'shipped':
        return <Truck size={20} />;
      case 'processing':
        return <MapPin size={20} />;
      default:
        return <Calendar size={20} />;
    }
  };

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <p className="user-greeting">Welcome, {user?.name}!</p>

      <div className="orders-container">
        {mockOrders.length === 0 ? (
          <div className="no-orders">
            <p>You haven't placed any orders yet</p>
          </div>
        ) : (
          <div className="orders-list">
            {mockOrders.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>{order.id}</h3>
                    <p>{new Date(order.date).toLocaleDateString()}</p>
                  </div>
                  <div className={`status ${order.status}`}>
                    <span>{getStatusIcon(order.status)}</span>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </div>
                </div>

                <div className="order-body">
                  <div className="order-info">
                    <span>{order.items} item(s)</span>
                    <span>|</span>
                    <span>${order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="order-footer">
                  <button className="track-btn">Track Order</button>
                  <button className="details-btn">View Details</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
