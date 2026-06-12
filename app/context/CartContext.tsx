'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product, CartItem } from '../types';

interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' };

function computeDerived(items: CartItem[]): { total: number; itemCount: number } {
  return {
    total: items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
    itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
  };
}

function cartReducer(state: CartState, action: CartAction): CartState {
  let items: CartItem[];

  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find((i) => i.product._id === action.payload.product._id);
      if (existing) {
        items = state.items.map((i) =>
          i.product._id === action.payload.product._id
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        );
      } else {
        items = [...state.items, { product: action.payload.product, quantity: action.payload.quantity }];
      }
      break;
    }
    case 'REMOVE_ITEM':
      items = state.items.filter((i) => i.product._id !== action.payload);
      break;
    case 'UPDATE_QTY':
      items = state.items
        .map((i) =>
          i.product._id === action.payload.productId
            ? { ...i, quantity: Math.max(1, action.payload.quantity) }
            : i
        )
        .filter((i) => i.quantity > 0);
      break;
    case 'CLEAR_CART':
      return { items: [], total: 0, itemCount: 0 };
    default:
      return state;
  }

  return { items, ...computeDerived(items) };
}

interface CartContextValue extends CartState {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0, itemCount: 0 });

  const addItem = (product: Product, quantity = 1) =>
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });

  const removeItem = (productId: string) => dispatch({ type: 'REMOVE_ITEM', payload: productId });

  const updateQty = (productId: string, quantity: number) =>
    dispatch({ type: 'UPDATE_QTY', payload: { productId, quantity } });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
