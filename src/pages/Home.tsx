import React from 'react';
import { Link } from 'react-router-dom';
import { ProductList } from '../components/ProductList';
import './Home.css';

export const Home: React.FC = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Your one-stop shop for everything you need</p>
          <Link to="/products" className="cta-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>🚚 Fast Shipping</h3>
          <p>Get your orders delivered quickly</p>
        </div>
        <div className="feature-card">
          <h3>💳 Secure Payment</h3>
          <p>Safe and encrypted transactions</p>
        </div>
        <div className="feature-card">
          <h3>🔄 Easy Returns</h3>
          <p>Hassle-free return policy</p>
        </div>
        <div className="feature-card">
          <h3>⭐ Best Prices</h3>
          <p>Competitive prices on all products</p>
        </div>
      </section>

      <section className="products-section">
        <h2>Featured Products</h2>
        <ProductList />
      </section>
    </div>
  );
};
