import { create } from 'zustand';

export type Category = 'Semua' | 'Makanan' | 'Minuman' | 'Snack';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  vendor_name: string;
  image_url: string;
}

export interface Settings {
  platform_name: string;
  wa_number: string;
  logo_url: string;
  cta_color: string;
}

export interface CartItem extends Product {
  quantity: number;
}

interface AppState {
  settings: Settings;
  products: Product[];
  isLoading: boolean;
  cart: CartItem[];
  isCartOpen: boolean;
  setSettings: (settings: Settings) => void;
  setProducts: (products: Product[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: (isOpen?: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  settings: {
    platform_name: 'Kurir PPPK',
    wa_number: '+6281234567890',
    logo_url: '',
    cta_color: '#25D366', // WA Green
  },
  products: [],
  isLoading: true,
  cart: [],
  isCartOpen: false,

  setSettings: (settings) => set({ settings }),
  setProducts: (products) => set({ products }),
  setIsLoading: (isLoading) => set({ isLoading }),

  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      };
    }
    return { cart: [...state.cart, { ...product, quantity: 1 }] };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.id !== productId)
  })),

  updateQuantity: (productId, quantity) => set((state) => {
    if (quantity <= 0) {
      return { cart: state.cart.filter(item => item.id !== productId) };
    }
    return {
      cart: state.cart.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    };
  }),

  clearCart: () => set({ cart: [] }),
  
  toggleCart: (isOpen) => set((state) => ({
    isCartOpen: isOpen !== undefined ? isOpen : !state.isCartOpen
  }))
}));
