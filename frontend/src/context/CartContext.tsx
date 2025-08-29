import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Cart, CartItem, Product } from '../types';

interface CartContextType extends Cart {
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartItemCount: () => number;
  getCartItem: (productId: string) => CartItem | undefined;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] };

const calculateCartTotals = (items: CartItem[]) => {
  const subtotal = items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  const taxRate = 0.18; // 18% GST
  const taxAmount = subtotal * taxRate;
  const shippingAmount = subtotal > 500 ? 0 : 50; // Free shipping over ₹500
  const totalAmount = subtotal + taxAmount + shippingAmount;

  return {
    subtotal,
    taxAmount,
    shippingAmount,
    totalAmount,
  };
};

const cartReducer = (state: Cart, action: CartAction): Cart => {
  let newItems: CartItem[];

  switch (action.type) {
    case 'ADD_ITEM':
      const existingItemIndex = state.items.findIndex(
        item => item.productId === action.payload.product._id
      );

      if (existingItemIndex > -1) {
        // Update existing item quantity
        newItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + action.payload.quantity }
            : item
        );
      } else {
        // Add new item
        newItems = [
          ...state.items,
          {
            productId: action.payload.product._id,
            product: action.payload.product,
            quantity: action.payload.quantity,
          },
        ];
      }

      return {
        items: newItems,
        ...calculateCartTotals(newItems),
      };

    case 'REMOVE_ITEM':
      newItems = state.items.filter(item => item.productId !== action.payload);
      return {
        items: newItems,
        ...calculateCartTotals(newItems),
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity <= 0) {
        // Remove item if quantity is 0 or negative
        newItems = state.items.filter(item => item.productId !== action.payload.productId);
      } else {
        newItems = state.items.map(item =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        );
      }

      return {
        items: newItems,
        ...calculateCartTotals(newItems),
      };

    case 'CLEAR_CART':
      return {
        items: [],
        subtotal: 0,
        taxAmount: 0,
        shippingAmount: 0,
        totalAmount: 0,
      };

    case 'LOAD_CART':
      return {
        items: action.payload,
        ...calculateCartTotals(action.payload),
      };

    default:
      return state;
  }
};

const initialState: Cart = {
  items: [],
  subtotal: 0,
  taxAmount: 0,
  shippingAmount: 0,
  totalAmount: 0,
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on app start
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartItems: CartItem[] = JSON.parse(savedCart);
        dispatch({ type: 'LOAD_CART', payload: cartItems });
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        localStorage.removeItem('cart');
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product: Product, quantity = 1): void => {
    if (quantity <= 0) return;
    if (product.stockQuantity < quantity) {
      throw new Error('Insufficient stock available');
    }
    
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity },
    });
  };

  const removeFromCart = (productId: string): void => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: productId,
    });
  };

  const updateQuantity = (productId: string, quantity: number): void => {
    const item = state.items.find(item => item.productId === productId);
    if (item && quantity > item.product.stockQuantity) {
      throw new Error('Insufficient stock available');
    }

    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { productId, quantity },
    });
  };

  const clearCart = (): void => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getCartItemCount = (): number => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartItem = (productId: string): CartItem | undefined => {
    return state.items.find(item => item.productId === productId);
  };

  const value: CartContextType = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartItemCount,
    getCartItem,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};