export interface CartItem {
  productId: number;
  planId: number;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addItem: (productId: number, planId: number, quantity: number) => void;
  removeItem: (productId: number, planId: number) => void;
  updateQuantity: (productId: number, planId: number, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}