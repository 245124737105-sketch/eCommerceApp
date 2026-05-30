import React from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { CartItem } from '../components/CartItem';
import { formatPrice } from '../utils/helpers';
import './Cart.css';

export const Cart: React.FC = () => {
  const { items, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  if (items.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <h1>Shopping Cart</h1>
        <div className="empty-cart-message">
          <p>Your cart is empty</p>
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>
      <div className="cart-content">
        <div className="cart-items">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>{formatPrice(totalPrice * 0.1)}</span>
          </div>
          <div className="summary-total">
            <span>Total:</span>
            <span>{formatPrice(totalPrice * 1.1)}</span>
          </div>

          <Link to="/order-review" className="checkout-btn">
            Proceed to Checkout
          </Link>

          <button onClick={clearCart} className="clear-cart-btn">
            Clear Cart
          </button>

          <Link to="/products" className="continue-shopping-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
