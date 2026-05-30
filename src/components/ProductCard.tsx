import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/helpers';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const [quantity, setQuantity] = React.useState(1);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setQuantity(1);
    alert(`Added ${quantity} item(s) to cart!`);
  };

  return (
    <div className="product-card">
      <div className="product-image" onClick={() => navigate(`/product/${product.id}`)}>
        <img src={product.image} alt={product.name} style={{ cursor: 'pointer' }} />
        {product.stock === 0 && <div className="out-of-stock">Out of Stock</div>}
      </div>
      <div className="product-info">
        <h3 
          onClick={() => navigate(`/product/${product.id}`)}
          style={{ cursor: 'pointer', color: '#3498db' }}
        >
          {product.name}
        </h3>
        <p className="description">{product.description}</p>
        <div className="rating">
          {product.rating && (
            <>
              <Star size={16} fill="#ffc107" color="#ffc107" />
              <span>{product.rating}</span>
              {product.reviews && <span>({product.reviews} reviews)</span>}
            </>
          )}
        </div>
        <div className="product-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <div className="actions">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              disabled={product.stock === 0}
              className="quantity-input"
            />
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="add-to-cart-btn"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
