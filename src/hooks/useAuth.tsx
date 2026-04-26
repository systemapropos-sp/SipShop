import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Customer, UserRole } from "../types/menu";

const diceBearAvatars = [
  "Felix", "Aneka", "Dusty", "Midnight", "Bella", "Leo", "Shadow", "Coco", "Lucky", "Oreo"
];

function generateAvatar(name: string) {
  const idx = name.charCodeAt(0) % diceBearAvatars.length;
  return `https://api.dicebear.com/7.x/notionists/svg?seed=${diceBearAvatars[idx]}_${encodeURIComponent(name)}`;
}

interface AuthContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  customers: Customer[];
  addCustomer: (customer: Omit<Customer, "id" | "avatar">) => void;
  updateCustomer: (id: string, data: Partial<Customer>) => void;
  removeCustomer: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("sipshop_role") as UserRole) || "client";
    }
    return "client";
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("sipshop_customers");
      if (saved) return JSON.parse(saved);
    }
    return [
      { id: "c1", name: "María López", phone: "8095550101", address: "Calle Principal #42", avatar: generateAvatar("María") },
      { id: "c2", name: "Carlos Pérez", phone: "8095550202", address: "Av. Libertad #15", avatar: generateAvatar("Carlos") },
      { id: "c3", name: "Ana García", phone: "8095550303", address: "Calle Sol #88", avatar: generateAvatar("Ana") },
    ];
  });

  const persistCustomers = useCallback((next: Customer[]) => {
    setCustomers(next);
    localStorage.setItem("sipshop_customers", JSON.stringify(next));
  }, []);

  const handleSetRole = useCallback((r: UserRole) => {
    setRole(r);
    localStorage.setItem("sipshop_role", r);
  }, []);

  const addCustomer = useCallback((customer: Omit<Customer, "id" | "avatar">) => {
    const newCustomer: Customer = {
      ...customer,
      id: `c_${Date.now()}`,
      avatar: generateAvatar(customer.name),
    };
    persistCustomers([...customers, newCustomer]);
  }, [customers, persistCustomers]);

  const updateCustomer = useCallback((id: string, data: Partial<Customer>) => {
    const updated = customers.map((c) =>
      c.id === id ? { ...c, ...data, avatar: data.name ? generateAvatar(data.name) : c.avatar } : c
    );
    persistCustomers(updated);
  }, [customers, persistCustomers]);

  const removeCustomer = useCallback((id: string) => {
    persistCustomers(customers.filter((c) => c.id !== id));
  }, [customers, persistCustomers]);

  return (
    <AuthContext.Provider value={{ role, setRole: handleSetRole, customers, addCustomer, updateCustomer, removeCustomer }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
