import { products } from '../models/data.js';

export function getProducts(req, res) {
  const { category, search } = req.query;
  
  let filtered = products;

  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filtered);
}

export function getProductById(req, res) {
  const product = products.find(p => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
}

export function createProduct(req, res) {
  const { name, price, category, image, description, stock } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: 'Required fields missing' });
  }

  const newProduct = {
    id: Date.now().toString(),
    name,
    price,
    category,
    image: image || 'https://via.placeholder.com/300x200?text=' + encodeURIComponent(name),
    description: description || '',
    stock: stock || 0
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
}

export function updateProduct(req, res) {
  const product = products.find(p => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  Object.assign(product, req.body);
  res.json(product);
}

export function deleteProduct(req, res) {
  const index = products.findIndex(p => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const deleted = products.splice(index, 1);
  res.json(deleted[0]);
}
