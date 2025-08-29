import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services/api';
import { Order, CheckoutData, OrdersResponse } from '../types';

export const useMyOrders = (page = 1, limit = 10) => {
  return useQuery<OrdersResponse>({
    queryKey: ['orders', 'my', page, limit],
    queryFn: () => apiService.getMyOrders(page, limit),
    staleTime: 2 * 60 * 1000, // 2 minutes
    cacheTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useOrder = (id: string) => {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => apiService.getOrder(id),
    enabled: !!id,
    staleTime: 2 * 60 * 1000,
    cacheTime: 5 * 60 * 1000,
  });
};

export const useTrackOrder = (orderNumber: string, email: string) => {
  return useQuery({
    queryKey: ['order', 'track', orderNumber, email],
    queryFn: () => apiService.trackOrder(orderNumber, email),
    enabled: !!orderNumber && !!email,
    staleTime: 1 * 60 * 1000, // 1 minute
    cacheTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (orderData: CheckoutData) => apiService.createOrder(orderData),
    onSuccess: () => {
      // Invalidate orders queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

export const useCancelOrder = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (orderId: string) => apiService.cancelOrder(orderId),
    onSuccess: () => {
      // Invalidate orders queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};

// Admin hooks
export const useAllOrders = (page = 1, limit = 20, status?: string) => {
  return useQuery<OrdersResponse>({
    queryKey: ['orders', 'admin', page, limit, status],
    queryFn: () => apiService.getAllOrders(page, limit, status),
    staleTime: 1 * 60 * 1000, // 1 minute
    cacheTime: 2 * 60 * 1000, // 2 minutes
  });
};

export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ 
      orderId, 
      status, 
      trackingNumber 
    }: { 
      orderId: string; 
      status: string; 
      trackingNumber?: string; 
    }) => apiService.updateOrderStatus(orderId, status, trackingNumber),
    onSuccess: () => {
      // Invalidate orders queries to refresh the list
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};