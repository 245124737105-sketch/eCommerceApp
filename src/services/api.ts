/// <reference types="vite/client" />
import axios, { AxiosInstance } from 'axios';
import type { Product, LoginCredentials, SignupData, AuthResponse, Order } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL as string || 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth-token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  // Auth endpoints
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async signup(data: SignupData): Promise<AuthResponse> {
    const response = await this.api.post('/auth/signup', data);
    return response.data;
  }

  async logout(): Promise<void> {
    await this.api.post('/auth/logout');
  }

  // Product endpoints
  async getProducts(): Promise<Product[]> {
    const response = await this.api.get('/products');
    return response.data;
  }

  async getProductById(id: string): Promise<Product> {
    const response = await this.api.get(`/products/${id}`);
    return response.data;
  }

  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const response = await this.api.post('/products', product);
    return response.data;
  }

  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    const response = await this.api.put(`/products/${id}`, product);
    return response.data;
  }

  async deleteProduct(id: string): Promise<void> {
    await this.api.delete(`/products/${id}`);
  }

  // Order endpoints
  async createOrder(items: any[]): Promise<Order> {
    const response = await this.api.post('/orders', { items });
    return response.data;
  }

  async getOrders(): Promise<Order[]> {
    const response = await this.api.get('/orders');
    return response.data;
  }

  async getOrderById(id: string): Promise<Order> {
    const response = await this.api.get(`/orders/${id}`);
    return response.data;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    const response = await this.api.put(`/orders/${id}`, { status });
    return response.data;
  }
}

export default new ApiService();
