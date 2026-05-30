import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/helpers';
import './OrderReview.css';

export const OrderReview: React.FC = () => {
  const { items, getTotalPrice } = useCartStore();
  const navigate = useNavigate();

  const totalPrice = getTotalPrice();
  const taxAmount = totalPrice * 0.1;
  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const finalTotal = totalPrice + taxAmount + shippingCost;

  if (items.length === 0) {
    return (
      <div className="order-review-page">
        <div className="empty-review">
          <h2>No items to review</h2>
          <button onClick={() => navigate('/products')} className="shop-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-review-page">
      <h1>Order Review</h1>

      <div className="review-container">
        <div className="review-items">
          <h2>Order Items</h2>
          <div className="items-list">
            {items.map((item) => (
              <div key={item.product.id} className="review-item">
                <img src={item.product.image} alt={item.product.name} />
                <div className="item-details">
                  <h4>{item.product.name}</h4>
                  <p>{item.product.description}</p>
                  <div className="item-pricing">
                    <span className="quantity">Qty: {item.quantity}</span>
                    <span className="price">
                      {formatPrice(item.product.price)} each
                    </span>
                    <span className="subtotal">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="review-summary">
          <h2>Order Summary</h2>

          <div className="summary-section">
            <h3>Price Breakdown</h3>
            <div className="summary-row">
              <span>Subtotal ({items.length} items):</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
            </div>
            {shippingCost > 0 && (
              <p className="free-shipping-info">
                Free shipping on orders over $100
              </p>
            )}
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>{formatPrice(taxAmount)}</span>
            </div>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total Amount:</span>
            <span>{formatPrice(finalTotal)}</span>
          </div>

          <div className="summary-section">
            <h3>Estimated Delivery</h3>
            <p className="delivery-info">
              Standard: 5-7 business days
            </p>
          </div>

          <div className="benefits">
            <div className="benefit">
              <span className="check">✓</span>
              <span>Secure payment processing</span>
            </div>
            <div className="benefit">
              <span className="check">✓</span>
              <span>Money-back guarantee</span>
            </div>
            <div className="benefit">
              <span className="check">✓</span>
              <span>Free returns within 30 days</span>
            </div>
          </div>

          <div className="action-buttons">
            <button
              onClick={() => navigate('/shipping')}
              className="proceed-btn"
            >
              Proceed to Payment
            </button>
            <button
              onClick={() => navigate('/cart')}
              className="edit-cart-btn"
            >
              Edit Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
