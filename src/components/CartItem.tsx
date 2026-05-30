import React from 'react';
import { Trash2, Minus, Plus } from 'lucide-react';
import { CartItem as CartItemType } from '../types';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/helpers';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();
  const { product, quantity } = item;

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && newQuantity <= product.stock) {
      updateQuantity(product.id, newQuantity);
    }
  };

  return (
    <div className="cart-item">
      <img src={product.image} alt={product.name} className="item-image" />
      <div className="item-details">
        <h4>{product.name}</h4>
        <p>{product.description}</p>
        <span className="item-price">{formatPrice(product.price)}</span>
      </div>
      <div className="item-actions">
        <div className="quantity-control">
          <button onClick={() => handleQuantityChange(quantity - 1)}>
            <Minus size={18} />
          </button>
          <span>{quantity}</span>
          <button onClick={() => handleQuantityChange(quantity + 1)}>
            <Plus size={18} />
          </button>
        </div>
        <span className="item-total">
          {formatPrice(product.price * quantity)}
        </span>
        <button
          onClick={() => removeItem(product.id)}
          className="delete-btn"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};
