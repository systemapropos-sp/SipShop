import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Product } from "@/types/menu";
import { products as initialProducts } from "@/types/menu";

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  paymentMethod: "cash" | "transfer";
  status: "pending" | "completed" | "cancelled";
  date: string;
  customerName?: string;
}

interface CartContextType {
  items: CartItem[];
  orders: Order[];
  products: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: Order) => void;
  completeOrder: (orderId: string) => void;
  cancelOrder: (orderId: string) => void;
  addProduct: (product: Product) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  removeProduct: (id: string) => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>([
    { id: "ORD-001", items: [{ ...initialProducts[0], quantity: 2 }, { ...initialProducts[2], quantity: 1 }], total: 2700, paymentMethod: "cash", status: "pending", date: "Hoy, 15:30", customerName: "Miguel S." },
    { id: "ORD-002", items: [{ ...initialProducts[1], quantity: 1 }], total: 650, paymentMethod: "transfer", status: "completed", date: "Ayer, 19:00", customerName: "Laura F." },
  ]);

  const addItem = useCallback((product: Product) => { setItems((prev) => { const existing = prev.find((item) => item.id === product.id); if (existing) return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item); return [...prev, { ...product, quantity: 1 }]; }); }, []);
  const removeItem = useCallback((productId: string) => { setItems((prev) => prev.filter((item) => item.id !== productId)); }, []);
  const updateQuantity = useCallback((productId: string, quantity: number) => { if (quantity <= 0) { setItems((prev) => prev.filter((item) => item.id !== productId)); return; } setItems((prev) => prev.map((item) => item.id === productId ? { ...item, quantity } : item)); }, []);
  const clearCart = useCallback(() => setItems([]), []);
  const addOrder = useCallback((order: Order) => { setOrders((prev) => [order, ...prev]); setItems([]); }, []);
  const completeOrder = useCallback((orderId: string) => { setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: "completed" } : o)); }, []);
  const cancelOrder = useCallback((orderId: string) => { setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: "cancelled" } : o)); }, []);
  const addProduct = useCallback((product: Product) => { setProducts((prev) => [...prev, product]); }, []);
  const updateProduct = useCallback((id: string, data: Partial<Product>) => { setProducts((prev) => prev.map((p) => p.id === id ? { ...p, ...data } : p)); }, []);
  const removeProduct = useCallback((id: string) => { setProducts((prev) => prev.filter((p) => p.id !== id)); }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, orders, products, addItem, removeItem, updateQuantity, clearCart, addOrder, completeOrder, cancelOrder, addProduct, updateProduct, removeProduct, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}
