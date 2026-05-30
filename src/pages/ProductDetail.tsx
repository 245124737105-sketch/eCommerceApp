import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Truck, Shield, RotateCcw } from 'lucide-react';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/helpers';
import './ProductDetail.css';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useProductStore();
  const { addItem } = useCartStore();
  
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="product-detail-page">
        <div className="not-found">
          <h2>Product not found</h2>
          <button onClick={() => navigate('/products')} className="back-btn">
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, quantity);
    navigate('/checkout');
  };

  return (
    <div className="product-detail-page">
      <button onClick={() => navigate('/products')} className="back-link">
        ← Back to Products
      </button>

      <div className="product-detail-container">
        <div className="product-images">
          <div className="main-image">
            <img src={product.image} alt={product.name} />
            {product.stock === 0 && <div className="stock-badge">Out of Stock</div>}
            {product.stock < 5 && product.stock > 0 && (
              <div className="low-stock-badge">Only {product.stock} left!</div>
            )}
          </div>
        </div>

        <div className="product-details">
          <div className="product-header">
            <h1>{product.name}</h1>
            <button
              className={`favorite-btn ${isFavorite ? 'active' : ''}`}
              onClick={() => setIsFavorite(!isFavorite)}
            >
              <Heart size={24} />
            </button>
          </div>

          <div className="rating-section">
            {product.rating && (
              <>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      fill={i < Math.floor(product.rating || 0) ? '#ffc107' : '#ddd'}
                      color={i < Math.floor(product.rating || 0) ? '#ffc107' : '#ddd'}
                    />
                  ))}
                </div>
                <span className="rating-text">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </>
            )}
          </div>

          <div className="price-section">
            <span className="price">{formatPrice(product.price)}</span>
            <span className="category">{product.category}</span>
          </div>

          <div className="description">
            <p>{product.description}</p>
          </div>

          <div className="product-info-grid">
            <div className="info-item">
              <Truck size={20} />
              <div>
                <h4>Free Shipping</h4>
                <p>On orders over $50</p>
              </div>
            </div>
            <div className="info-item">
              <Shield size={20} />
              <div>
                <h4>Secure Payment</h4>
                <p>100% secure transactions</p>
              </div>
            </div>
            <div className="info-item">
              <RotateCcw size={20} />
              <div>
                <h4>Easy Returns</h4>
                <p>30-day return policy</p>
              </div>
            </div>
          </div>

          <div className="purchase-section">
            <div className="quantity-selector">
              <label htmlFor="quantity">Quantity:</label>
              <div className="quantity-control">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={product.stock === 0}
                >
                  −
                </button>
                <input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                  max={product.stock}
                  disabled={product.stock === 0}
                />
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={product.stock === 0}
                >
                  +
                </button>
              </div>
            </div>

            <div className="action-buttons">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`add-to-cart-btn ${addedToCart ? 'added' : ''}`}
              >
                {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="buy-now-btn"
              >
                Buy Now
              </button>
            </div>
          </div>

          <div className="stock-info">
            {product.stock === 0 ? (
              <p className="out-of-stock-text">This item is currently out of stock</p>
            ) : product.stock < 5 ? (
              <p className="low-stock-text">Only {product.stock} item(s) left in stock</p>
            ) : (
              <p className="in-stock-text">In Stock - Usually ships within 2-3 days</p>
            )}
          </div>
        </div>
      </div>

      <div className="related-products">
        <h2>Related Products</h2>
        <div className="related-grid">
          {products
            .filter((p) => p.category === product.category && p.id !== product.id)
            .slice(0, 4)
            .map((relatedProduct) => (
              <div
                key={relatedProduct.id}
                className="related-card"
                onClick={() => navigate(`/product/${relatedProduct.id}`)}
              >
                <img src={relatedProduct.image} alt={relatedProduct.name} />
                <h4>{relatedProduct.name}</h4>
                <p>{formatPrice(relatedProduct.price)}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
