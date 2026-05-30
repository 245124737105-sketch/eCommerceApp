import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { MapPin, Truck, AlertCircle } from 'lucide-react';
import './Shipping.css';

interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  price: number;
  days: string;
  icon: string;
}

export const Shipping: React.FC = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const shippingMethods: ShippingMethod[] = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      description: 'Delivery in 5-7 business days',
      price: 9.99,
      days: '5-7',
      icon: '📦',
    },
    {
      id: 'express',
      name: 'Express Shipping',
      description: 'Delivery in 2-3 business days',
      price: 19.99,
      days: '2-3',
      icon: '🚚',
    },
    {
      id: 'overnight',
      name: 'Overnight Shipping',
      description: 'Next day delivery',
      price: 39.99,
      days: '1',
      icon: '✈️',
    },
  ];

  if (!isAuthenticated) {
    return (
      <div className="shipping-page">
        <div className="auth-required">
          <AlertCircle size={48} />
          <h2>Login Required</h2>
          <p>Please login to proceed with shipping options</p>
          <button onClick={() => navigate('/login')} className="login-btn">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipCode.trim()) newErrors.zipCode = 'Zip code is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleContinue = () => {
    if (validateForm()) {
      // Store shipping data and navigate to payment
      sessionStorage.setItem('shippingData', JSON.stringify(formData));
      sessionStorage.setItem('shippingMethod', selectedShipping);
      navigate('/payment');
    }
  };

  return (
    <div className="shipping-page">
      <h1>Shipping Information</h1>

      <div className="shipping-container">
        <div className="shipping-form-section">
          <h2>
            <MapPin size={24} /> Delivery Address
          </h2>

          <form className="shipping-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? 'error' : ''}
                />
                {errors.firstName && (
                  <span className="error-text">{errors.firstName}</span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={errors.lastName ? 'error' : ''}
                />
                {errors.lastName && (
                  <span className="error-text">{errors.lastName}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Street Address *</label>
              <input
                id="address"
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? 'error' : ''}
              />
              {errors.address && <span className="error-text">{errors.address}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={errors.city ? 'error' : ''}
                />
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  id="state"
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className={errors.state ? 'error' : ''}
                />
                {errors.state && <span className="error-text">{errors.state}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="zipCode">Zip Code *</label>
                <input
                  id="zipCode"
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleChange}
                  className={errors.zipCode ? 'error' : ''}
                />
                {errors.zipCode && <span className="error-text">{errors.zipCode}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="country">Country</label>
              <select
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
              >
                <option>United States</option>
                <option>Canada</option>
                <option>Mexico</option>
              </select>
            </div>
          </form>
        </div>

        <div className="shipping-methods-section">
          <h2>
            <Truck size={24} /> Shipping Method
          </h2>

          <div className="methods-list">
            {shippingMethods.map((method) => (
              <div
                key={method.id}
                className={`shipping-option ${
                  selectedShipping === method.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedShipping(method.id)}
              >
                <div className="option-header">
                  <input
                    type="radio"
                    id={method.id}
                    name="shipping"
                    value={method.id}
                    checked={selectedShipping === method.id}
                    onChange={() => setSelectedShipping(method.id)}
                  />
                  <label htmlFor={method.id}>
                    <span className="icon">{method.icon}</span>
                    <span className="name">{method.name}</span>
                  </label>
                </div>
                <div className="option-details">
                  <p>{method.description}</p>
                  <span className="price">${method.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="shipping-info-box">
            <h3>Shipping Information</h3>
            <ul>
              <li>Orders are processed within 1-2 business days</li>
              <li>Tracking information will be sent via email</li>
              <li>Free standard shipping on orders over $100</li>
              <li>International shipping available</li>
            </ul>
          </div>

          <button onClick={handleContinue} className="continue-btn">
            Continue to Payment
          </button>
          <button onClick={() => navigate('/cart')} className="back-btn">
            Back to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
