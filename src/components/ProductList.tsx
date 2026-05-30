import React, { useEffect, useState } from 'react';
import { useProductStore } from '../store/productStore';
import { ProductCard } from './ProductCard';
import { Search } from 'lucide-react';
import './ProductList.css';

export const ProductList: React.FC = () => {
  const {
    products,
    filteredProducts,
    loading,
    error,
    setProducts,
    filterByCategory,
    searchProducts,
  } = useProductStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    // Simulate fetching products (replace with actual API call)
    const mockProducts = [
      {
        id: '1',
        name: 'Laptop',
        description: 'High-performance laptop',
        price: 999.99,
        category: 'electronics',
        image: 'https://via.placeholder.com/300x200?text=Laptop',
        stock: 10,
        rating: 4.5,
        reviews: 120,
      },
      {
        id: '2',
        name: 'Headphones',
        description: 'Wireless noise-cancelling headphones',
        price: 199.99,
        category: 'electronics',
        image: 'https://via.placeholder.com/300x200?text=Headphones',
        stock: 25,
        rating: 4.8,
        reviews: 250,
      },
      {
        id: '3',
        name: 'T-Shirt',
        description: 'Comfortable cotton t-shirt',
        price: 29.99,
        category: 'clothing',
        image: 'https://via.placeholder.com/300x200?text=T-Shirt',
        stock: 50,
        rating: 4.2,
        reviews: 80,
      },
      {
        id: '4',
        name: 'Running Shoes',
        description: 'Professional running shoes',
        price: 129.99,
        category: 'shoes',
        image: 'https://via.placeholder.com/300x200?text=Shoes',
        stock: 15,
        rating: 4.6,
        reviews: 150,
      },
      {
        id: '5',
        name: 'Smartwatch',
        description: 'Advanced fitness tracking smartwatch',
        price: 349.99,
        category: 'electronics',
        image: 'https://via.placeholder.com/300x200?text=Smartwatch',
        stock: 8,
        rating: 4.4,
        reviews: 95,
      },
      {
        id: '6',
        name: 'Jeans',
        description: 'Classic denim jeans',
        price: 59.99,
        category: 'clothing',
        image: 'https://via.placeholder.com/300x200?text=Jeans',
        stock: 30,
        rating: 4.3,
        reviews: 110,
      },
    ];
    setProducts(mockProducts);
  }, [setProducts]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query) {
      searchProducts(query);
    } else {
      filterByCategory(selectedCategory);
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    filterByCategory(category);
  };

  const categories = ['all', ...new Set(products.map((p) => p.category))];

  if (error) {
    return <div className="error-message">Error: {error}</div>;
  }

  return (
    <div className="product-list-container">
      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-btn ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : filteredProducts.length === 0 ? (
        <div className="no-products">No products found</div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
