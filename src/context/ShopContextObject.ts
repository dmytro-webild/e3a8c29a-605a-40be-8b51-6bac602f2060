import { createContext } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  demoSource: string;
  quantity: number;
  variant?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  rating?: number;
  image: string;
  category: string;
  demoSource: string;
  description: string;
  tags?: string[];
}

export interface ShopContextType {
  cart: CartItem[];
  wishlist: ProductItem[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isCheckoutOpen: boolean;
  activeDemoProduct: ProductItem | null;
  toastMessage: string | null;
  addToCart: (product: ProductItem, variant?: string) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: ProductItem) => void;
  isInWishlist: (id: string) => boolean;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsCheckoutOpen: (open: boolean) => void;
  openProductQuickView: (product: ProductItem | null) => void;
  showToast: (msg: string) => void;
  cartTotal: number;
  cartCount: number;
}

export const ShopContext = createContext<ShopContextType | undefined>(undefined);
