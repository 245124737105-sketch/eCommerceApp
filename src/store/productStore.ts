import { create } from 'zustand';
import { Product } from '../types';

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  loading: boolean;
  error: string | null;
  setProducts: (products: Product[]) => void;
  setFilteredProducts: (products: Product[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  filterByCategory: (category: string) => void;
  searchProducts: (query: string) => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  filteredProducts: [],
  loading: false,
  error: null,
  setProducts: (products) =>
    set({
      products,
      filteredProducts: products,
    }),
  setFilteredProducts: (filteredProducts) => set({ filteredProducts }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  filterByCategory: (category) => {
    const { products } = get();
    if (category === 'all') {
      set({ filteredProducts: products });
    } else {
      set({
        filteredProducts: products.filter((p) => p.category === category),
      });
    }
  },
  searchProducts: (query) => {
    const { products } = get();
    const lowercaseQuery = query.toLowerCase();
    set({
      filteredProducts: products.filter(
        (p) =>
          p.name.toLowerCase().includes(lowercaseQuery) ||
          p.description.toLowerCase().includes(lowercaseQuery)
      ),
    });
  },
}));
