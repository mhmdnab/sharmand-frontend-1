import { useQuery, useMutation, useQueryClient, QueryClient } from '@tanstack/react-query';
import { Product, User } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// API Helper Functions
const api = {
  // Products
  getProducts: async (): Promise<Product[]> => {
    const response = await fetch(`${API_URL}/api/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return response.json();
  },

  addProduct: async (product: Omit<Product, '_id'>, token: string): Promise<Product> => {
    const response = await fetch(`${API_URL}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token,
      },
      body: JSON.stringify(product),
    });
    if (!response.ok) {
      throw new Error('Failed to add product');
    }
    return response.json();
  },

  updateProduct: async (product: Product, token: string): Promise<Product> => {
    const response = await fetch(`${API_URL}/api/products/${product._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-auth-token': token,
      },
      body: JSON.stringify(product),
    });
    if (!response.ok) {
      throw new Error('Failed to update product');
    }
    return response.json();
  },

  deleteProduct: async (id: string, token: string): Promise<void> => {
    const response = await fetch(`${API_URL}/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'x-auth-token': token,
      },
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.msg || 'Failed to delete product');
    }
  },

  // Auth
  login: async (email: string, password: string): Promise<User> => {
    const response = await fetch(`${API_URL}/api/admin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.msg || 'Invalid credentials');
    }
    return response.json();
  },

  register: async (name: string, email: string, password: string): Promise<User> => {
    const response = await fetch(`${API_URL}/api/admin/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.msg || 'Registration failed');
    }
    return response.json();
  },

  // Upload
  uploadImage: async (file: File, token: string): Promise<{ url: string }> => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(`${API_URL}/api/upload`, {
      method: 'POST',
      headers: {
        'x-auth-token': token,
      },
      body: formData,
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.msg || 'Failed to upload image');
    }
    return response.json();
  },
};

// Query Keys
export const queryKeys = {
  products: ['products'] as const,
};

// Custom Hooks - Queries
export const useProducts = () => {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: api.getProducts,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

// Custom Hooks - Mutations
export const useAddProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ product, token }: { product: Omit<Product, '_id'>; token: string }) =>
      api.addProduct(product, token),
    onSuccess: () => {
      // Invalidate and refetch products
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    onError: (error) => {
      console.error('Error adding product:', error);
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ product, token }: { product: Product; token: string }) =>
      api.updateProduct(product, token),
    onSuccess: () => {
      // Invalidate and refetch products
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    onError: (error) => {
      console.error('Error updating product:', error);
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, token }: { id: string; token: string }) =>
      api.deleteProduct(id, token),
    onSuccess: () => {
      // Invalidate and refetch products
      queryClient.invalidateQueries({ queryKey: queryKeys.products });
    },
    onError: (error) => {
      console.error('Error deleting product:', error);
    },
  });
};

export const useLogin = () => {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      api.login(email, password),
    onError: (error) => {
      console.error('Error logging in:', error);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: ({ name, email, password }: { name: string; email: string; password: string }) =>
      api.register(name, email, password),
    onError: (error) => {
      console.error('Error registering:', error);
    },
  });
};

export const useUploadImage = () => {
  return useMutation({
    mutationFn: ({ file, token }: { file: File; token: string }) =>
      api.uploadImage(file, token),
    onError: (error) => {
      console.error('Error uploading image:', error);
    },
  });
};

// Create QueryClient instance
export const createQueryClient = (): QueryClient => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        retry: 3,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      },
      mutations: {
        retry: 1,
      },
    },
  });
};
