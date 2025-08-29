import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services/api';
import { Product, ProductFilters, ProductsResponse } from '../types';

export const useProducts = (filters?: ProductFilters) => {
  return useQuery<ProductsResponse>({
    queryKey: ['products', filters],
    queryFn: () => apiService.getProducts(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => apiService.getProduct(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: () => apiService.getProductsByCategory(category),
    enabled: !!category,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => apiService.getCategories(),
    staleTime: 30 * 60 * 1000, // 30 minutes
    cacheTime: 60 * 60 * 1000, // 1 hour
  });
};

export const useInvalidateProducts = () => {
  const queryClient = useQueryClient();
  
  return {
    invalidateProducts: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
    invalidateProduct: (id: string) => queryClient.invalidateQueries({ queryKey: ['product', id] }),
    invalidateCategories: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
  };
};