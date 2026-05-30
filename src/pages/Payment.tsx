import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { CreditCard, Lock, AlertCircle } from 'lucide-react';
import { formatPrice } from '../utils/helpers';
import './Payment.css';

interface PaymentFormData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  billingAddress: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
}

export const Payment: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState<PaymentFormData>({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    billingAddress: '',
    billingCity: '',
    billingState: '',
    billingZip: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const totalPrice = getTotalPrice();
  const taxAmount = totalPrice * 0.1;
  const shippingCost = totalPrice > 100 ? 0 : 9.99;
  const finalTotal = totalPrice + taxAmount + shippingCost;

  if (!isAuthenticated) {
    return (
      <div className="payment-page">
        <div className="auth-required">
          <AlertCircle size={48} />
          <h2>Login Required</h2>
          <button onClick={() => navigate('/login')} className="login-btn">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="payment-page">
        <div className="empty-cart">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate('/products')} className="shop-btn">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.cardholderName.trim()) {
      newErrors.cardholderName = 'Cardholder name is required';
    }

    const cardNumber = formData.cardNumber.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cardNumber)) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
      newErrors.expiryDate = 'Format: MM/YY';
    }

    if (!/^\d{3,4}$/.test(formData.cvv)) {
      newErrors.cvv = 'CVV must be 3-4 digits';
    }

    if (!formData.billingAddress.trim()) {
      newErrors.billingAddress = 'Billing address is required';
    }

    if (!formData.billingCity.trim()) {
      newErrors.billingCity = 'City is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    // Format card number
    if (name === 'cardNumber') {
      value = value.replace(/\s/g, '').slice(0, 16);
      value = value.replace(/(\d{4})/g, '$1 ').trim();
    }

    // Format expiry date
    if (name === 'expiryDate') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
    }

    // Limit CVV
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').slice(0, 4);
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      setPaymentSuccess(true);
      clearCart();

      setTimeout(() => {
        navigate('/order-confirmation');
      }, 2000);
    } catch (error) {
      setErrors({ submit: 'Payment failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="payment-page">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h2>Payment Successful!</h2>
          <p>Your order has been placed successfully.</p>
          <p>Redirecting to order confirmation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <h1>Payment</h1>

      <div className="payment-container">
        <div className="payment-form-section">
          <h2>
            <CreditCard size={24} /> Payment Details
          </h2>

          <form onSubmit={handleSubmit} className="payment-form">
            <div className="security-info">
              <Lock size={18} />
              <span>Your payment information is secure and encrypted</span>
            </div>

            <div className="form-section">
              <h3>Card Information</h3>

              <div className="form-group">
                <label htmlFor="cardholderName">Cardholder Name *</label>
                <input
                  id="cardholderName"
                  type="text"
                  name="cardholderName"
                  value={formData.cardholderName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={errors.cardholderName ? 'error' : ''}
                />
                {errors.cardholderName && (
                  <span className="error-text">{errors.cardholderName}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="cardNumber">Card Number *</label>
                <input
                  id="cardNumber"
                  type="text"
                  name="cardNumber"
                  value={formData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  className={errors.cardNumber ? 'error' : ''}
                />
                {errors.cardNumber && (
                  <span className="error-text">{errors.cardNumber}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">Expiry Date *</label>
                  <input
                    id="expiryDate"
                    type="text"
                    name="expiryDate"
                    value={formData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    className={errors.expiryDate ? 'error' : ''}
                  />
                  {errors.expiryDate && (
                    <span className="error-text">{errors.expiryDate}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">CVV *</label>
                  <input
                    id="cvv"
                    type="text"
                    name="cvv"
                    value={formData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    className={errors.cvv ? 'error' : ''}
                  />
                  {errors.cvv && (
                    <span className="error-text">{errors.cvv}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Billing Address</h3>

              <div className="form-group">
                <label htmlFor="billingAddress">Address *</label>
                <input
                  id="billingAddress"
                  type="text"
                  name="billingAddress"
                  value={formData.billingAddress}
                  onChange={handleChange}
                  placeholder="123 Main Street"
                  className={errors.billingAddress ? 'error' : ''}
                />
                {errors.billingAddress && (
                  <span className="error-text">{errors.billingAddress}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="billingCity">City *</label>
                  <input
                    id="billingCity"
                    type="text"
                    name="billingCity"
                    value={formData.billingCity}
                    onChange={handleChange}
                    placeholder="New York"
                    className={errors.billingCity ? 'error' : ''}
                  />
                  {errors.billingCity && (
                    <span className="error-text">{errors.billingCity}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="billingState">State *</label>
                  <input
                    id="billingState"
                    type="text"
                    name="billingState"
                    value={formData.billingState}
                    onChange={handleChange}
                    placeholder="NY"
                    className={errors.billingState ? 'error' : ''}
                  />
                  {errors.billingState && (
                    <span className="error-text">{errors.billingState}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="billingZip">Zip Code *</label>
                  <input
                    id="billingZip"
                    type="text"
                    name="billingZip"
                    value={formData.billingZip}
                    onChange={handleChange}
                    placeholder="10001"
                    className={errors.billingZip ? 'error' : ''}
                  />
                  {errors.billingZip && (
                    <span className="error-text">{errors.billingZip}</span>
                  )}
                </div>
              </div>
            </div>

            {errors.submit && (
              <div className="submit-error">
                <AlertCircle size={18} />
                <span>{errors.submit}</span>
              </div>
            )}

            <button type="submit" disabled={loading} className="pay-btn">
              {loading ? 'Processing...' : `Pay ${formatPrice(finalTotal)}`}
            </button>
          </form>
        </div>

        <div className="order-summary-section">
          <h2>Order Summary</h2>

          <div className="summary-items">
            {items.map((item) => (
              <div key={item.product.id} className="summary-item">
                <span className="item-name">{item.product.name}</span>
                <span className="item-quantity">x{item.quantity}</span>
                <span className="item-price">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="summary-divider"></div>

          <div className="summary-breakdown">
            <div className="breakdown-row">
              <span>Subtotal:</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="breakdown-row">
              <span>Shipping:</span>
              <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}</span>
            </div>
            <div className="breakdown-row">
              <span>Tax (10%):</span>
              <span>{formatPrice(taxAmount)}</span>
            </div>
          </div>

          <div className="summary-total">
            <span>Total Amount:</span>
            <span>{formatPrice(finalTotal)}</span>
          </div>

          <div className="accepted-cards">
            <p>Accepted Payment Methods:</p>
            <div className="card-logos">
              <span>💳 Visa</span>
              <span>💳 Mastercard</span>
              <span>💳 Amex</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
