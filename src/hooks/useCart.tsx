import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { CartItem, Product, Order } from "../types/menu";
import { initialProducts } from "../types/menu";

interface CartContextType {
  items: CartItem[];
  products: Product[];
  orders: Order[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  addOrder: (order: Omit<Order, "id" | "status" | "createdAt">) => string;
  completeOrder: (id: string) => void;
  cancelOrder: (id: string) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  removeProduct: (id: string) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sipshop_cart");
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sipshop_products");
      if (saved) return JSON.parse(saved);
    }
    return initialProducts;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sipshop_orders");
      if (saved) return JSON.parse(saved);
    }
    return [
      {
        id: "o1",
        items: [{ product: initialProducts[0], quantity: 2 }],
        total: 90,
        customerName: "María López",
        customerPhone: "8095550101",
        address: "Calle Principal #42",
        paymentMethod: "cash",
        status: "completed",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "o2",
        items: [{ product: initialProducts[4], quantity: 1 }, { product: initialProducts[6], quantity: 3 }],
        total: 345,
        customerName: "Carlos Pérez",
        customerPhone: "8095550202",
        address: "Av. Libertad #15",
        paymentMethod: "transfer",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
    ];
  });

  const persistCart = useCallback((next: CartItem[]) => {
    setItems(next);
    localStorage.setItem("sipshop_cart", JSON.stringify(next));
  }, []);

  const persistProducts = useCallback((next: Product[]) => {
    setProducts(next);
    localStorage.setItem("sipshop_products", JSON.stringify(next));
  }, []);

  const persistOrders = useCallback((next: Order[]) => {
    setOrders(next);
    localStorage.setItem("sipshop_orders", JSON.stringify(next));
  }, []);

  const addItem = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      let next: CartItem[];
      if (existing) {
        next = prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        next = [...prev, { product, quantity: 1 }];
      }
      localStorage.setItem("sipshop_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.product.id !== productId);
      localStorage.setItem("sipshop_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      const next = quantity <= 0
        ? prev.filter((i) => i.product.id !== productId)
        : prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i));
      localStorage.setItem("sipshop_cart", JSON.stringify(next));
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const addOrder = useCallback((order: Omit<Order, "id" | "status" | "createdAt">) => {
    const newOrder: Order = {
      ...order,
      id: `o_${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    persistOrders([newOrder, ...orders]);
    return newOrder.id;
  }, [orders, persistOrders]);

  const completeOrder = useCallback((id: string) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: "completed" as const } : o));
    persistOrders(updated);
  }, [orders, persistOrders]);

  const cancelOrder = useCallback((id: string) => {
    const updated = orders.map((o) => (o.id === id ? { ...o, status: "cancelled" as const } : o));
    persistOrders(updated);
  }, [orders, persistOrders]);

  const addProduct = useCallback((product: Omit<Product, "id">) => {
    const newProduct: Product = {
      ...product,
      id: `p_${Date.now()}`,
    };
    persistProducts([...products, newProduct]);
  }, [products, persistProducts]);

  const updateProduct = useCallback((id: string, data: Partial<Product>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...data } : p));
    persistProducts(updated);
  }, [products, persistProducts]);

  const removeProduct = useCallback((id: string) => {
    persistProducts(products.filter((p) => p.id !== id));
  }, [products, persistProducts]);

  return (
    <CartContext.Provider
      value={{
        items,
        products,
        orders,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        addOrder,
        completeOrder,
        cancelOrder,
        addProduct,
        updateProduct,
        removeProduct,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be inside CartProvider");
  return ctx;
}
