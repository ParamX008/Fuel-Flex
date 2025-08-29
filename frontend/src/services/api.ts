import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { 
  User, 
  Product, 
  Order, 
  LoginCredentials, 
  RegisterCredentials, 
  ProductFilters,
  ProductsResponse,
  OrdersResponse,
  CheckoutData,
  ApiResponse
} from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      withCredentials: true,
    });

    // Add auth token to requests
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle auth errors
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/auth';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(credentials: LoginCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    const response: AxiosResponse = await this.api.post('/auth/login', credentials);
    return response.data;
  }

  async register(credentials: RegisterCredentials): Promise<ApiResponse<{ user: User; token: string }>> {
    const response: AxiosResponse = await this.api.post('/auth/register', credentials);
    return response.data;
  }

  async logout(): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.post('/auth/logout');
    return response.data;
  }

  async getMe(): Promise<ApiResponse<{ user: User }>> {
    const response: AxiosResponse = await this.api.get('/auth/me');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<{ user: User }>> {
    const response: AxiosResponse = await this.api.put('/auth/updatedetails', data);
    return response.data;
  }

  async updatePassword(data: { currentPassword: string; newPassword: string }): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.put('/auth/updatepassword', data);
    return response.data;
  }

  // Product endpoints
  async getProducts(filters?: ProductFilters): Promise<ProductsResponse> {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
    }

    const response: AxiosResponse = await this.api.get(`/products?${params.toString()}`);
    return response.data;
  }

  async getProduct(id: string): Promise<ApiResponse<{ product: Product }>> {
    const response: AxiosResponse = await this.api.get(`/products/${id}`);
    return response.data;
  }

  async getProductsByCategory(category: string): Promise<ApiResponse<{ products: Product[] }>> {
    const response: AxiosResponse = await this.api.get(`/products/category/${category}`);
    return response.data;
  }

  async getCategories(): Promise<ApiResponse<{ categories: string[] }>> {
    const response: AxiosResponse = await this.api.get('/products/categories');
    return response.data;
  }

  // Order endpoints
  async createOrder(orderData: CheckoutData): Promise<ApiResponse<{ order: Order }>> {
    const response: AxiosResponse = await this.api.post('/orders', orderData);
    return response.data;
  }

  async getMyOrders(page = 1, limit = 10): Promise<OrdersResponse> {
    const response: AxiosResponse = await this.api.get(`/orders?page=${page}&limit=${limit}`);
    return response.data;
  }

  async getOrder(id: string): Promise<ApiResponse<{ order: Order }>> {
    const response: AxiosResponse = await this.api.get(`/orders/${id}`);
    return response.data;
  }

  async trackOrder(orderNumber: string, email: string): Promise<ApiResponse<{ order: Order }>> {
    const response: AxiosResponse = await this.api.get(`/orders/track/${orderNumber}?email=${email}`);
    return response.data;
  }

  async cancelOrder(id: string): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.put(`/orders/${id}/cancel`);
    return response.data;
  }

  // Admin endpoints
  async createProduct(productData: Partial<Product>): Promise<ApiResponse<{ product: Product }>> {
    const response: AxiosResponse = await this.api.post('/products', productData);
    return response.data;
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<ApiResponse<{ product: Product }>> {
    const response: AxiosResponse = await this.api.put(`/products/${id}`, productData);
    return response.data;
  }

  async deleteProduct(id: string): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.delete(`/products/${id}`);
    return response.data;
  }

  async getAllOrders(page = 1, limit = 20, status?: string): Promise<OrdersResponse> {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });
    
    if (status && status !== 'all') {
      params.append('status', status);
    }

    const response: AxiosResponse = await this.api.get(`/orders/admin/all?${params.toString()}`);
    return response.data;
  }

  async updateOrderStatus(id: string, status: string, trackingNumber?: string): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.put(`/orders/${id}/status`, {
      status,
      trackingNumber,
    });
    return response.data;
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    const response: AxiosResponse = await this.api.get('/health');
    return response.data;
  }
}

export const apiService = new ApiService();
export default apiService;