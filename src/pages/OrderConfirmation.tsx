import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { CheckCircle, Package, Download, Share2 } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import './OrderConfirmation.css';

export const OrderConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice } = useCartStore();

  const orderNumber = 'ORD-' + Date.now();
  const totalPrice = getTotalPrice();
  const taxAmount = totalPrice * 0.1;
  const finalTotal = totalPrice + taxAmount;

  const handleDownloadInvoice = () => {
    alert('Invoice downloaded! (Mock)');
  };

  const handleShareOrder = () => {
    const text = `I just placed an order #${orderNumber} on ShopHub! Check it out.`;
    if (navigator.share) {
      navigator.share({
        title: 'ShopHub Order',
        text: text,
      });
    } else {
      alert('Order details: ' + text);
    }
  };

  return (
    <div className="order-confirmation-page">
      <div className="confirmation-container">
        <div className="success-header">
          <CheckCircle size={80} />
          <h1>Order Confirmed!</h1>
          <p>Thank you for your purchase</p>
        </div>

        <div className="order-number-section">
          <p className="label">Order Number</p>
          <p className="order-number">{orderNumber}</p>
          <p className="order-date">
            Order placed on {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div className="confirmation-content">
          <div className="order-details">
            <h2>Order Summary</h2>

            <div className="items-section">
              <h3>Items Ordered</h3>
              <div className="order-items">
                {items.map((item) => (
                  <div key={item.product.id} className="order-item">
                    <div className="item-info">
                      <p className="item-name">{item.product.name}</p>
                      <p className="item-details">
                        Quantity: {item.quantity} × {formatPrice(item.product.price)}
                      </p>
                    </div>
                    <p className="item-total">
                      {formatPrice(item.product.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="pricing-section">
              <div className="price-row">
                <span>Subtotal:</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="price-row">
                <span>Shipping:</span>
                <span>FREE</span>
              </div>
              <div className="price-row">
                <span>Tax:</span>
                <span>{formatPrice(taxAmount)}</span>
              </div>
              <div className="price-total">
                <span>Total Amount Paid:</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <div className="shipping-address">
              <h3>Shipping Address</h3>
              <p>123 Main Street</p>
              <p>New York, NY 10001</p>
              <p>United States</p>
            </div>

            <div className="status-section">
              <h3>Order Status</h3>
              <div className="status-timeline">
                <div className="status-step completed">
                  <div className="status-dot"></div>
                  <p>Order Confirmed</p>
                </div>
                <div className="status-step">
                  <div className="status-dot"></div>
                  <p>Processing</p>
                </div>
                <div className="status-step">
                  <div className="status-dot"></div>
                  <p>Shipped</p>
                </div>
                <div className="status-step">
                  <div className="status-dot"></div>
                  <p>Delivered</p>
                </div>
              </div>
            </div>
          </div>

          <div className="confirmation-sidebar">
            <div className="info-box">
              <Package size={24} />
              <h4>What's Next?</h4>
              <ul>
                <li>You'll receive a shipping confirmation email shortly</li>
                <li>Track your order from the account page</li>
                <li>Estimated delivery: 5-7 business days</li>
              </ul>
            </div>

            <div className="actions">
              <button onClick={handleDownloadInvoice} className="action-btn">
                <Download size={18} />
                Download Invoice
              </button>
              <button onClick={handleShareOrder} className="action-btn">
                <Share2 size={18} />
                Share Order
              </button>
            </div>

            <div className="help-box">
              <h4>Need Help?</h4>
              <p>Check your email for order confirmation and tracking details.</p>
              <a href="mailto:support@shophub.com" className="contact-link">
                Contact Support
              </a>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button onClick={() => navigate('/orders')} className="primary-btn">
            View All Orders
          </button>
          <button onClick={() => navigate('/products')} className="secondary-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};
