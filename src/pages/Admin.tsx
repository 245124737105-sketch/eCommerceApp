import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import './Admin.css';

interface AdminProduct {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export const Admin: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [products, setProducts] = useState<AdminProduct[]>([
    { id: '1', name: 'Laptop', price: 999.99, stock: 10, category: 'electronics' },
    { id: '2', name: 'T-Shirt', price: 29.99, stock: 50, category: 'clothing' },
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: 0,
    stock: 0,
    category: '',
  });

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="admin-page">
        <div className="unauthorized">
          <h2>Access Denied</h2>
          <p>You need admin permissions to access this page</p>
        </div>
      </div>
    );
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price > 0 && newProduct.stock > 0) {
      const product: AdminProduct = {
        id: Date.now().toString(),
        ...newProduct,
      };
      setProducts([...products, product]);
      setNewProduct({ name: '', price: 0, stock: 0, category: '' });
      alert('Product added successfully!');
    }
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      <div className="admin-container">
        <section className="add-product-section">
          <h2>Add New Product</h2>
          <form onSubmit={handleAddProduct} className="add-product-form">
            <div className="form-group">
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, name: e.target.value })
                }
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <input
                  type="number"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, price: parseFloat(e.target.value) })
                  }
                  step="0.01"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="number"
                  placeholder="Stock"
                  value={newProduct.stock}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Category"
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, category: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <button type="submit" className="add-btn">
              <Plus size={20} /> Add Product
            </button>
          </form>
        </section>

        <section className="products-management">
          <h2>Product Management</h2>
          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>{product.category}</td>
                    <td>
                      <button className="edit-btn">
                        <Edit2 size={16} />
                      </button>
                      <button
                        className="delete-btn"
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
