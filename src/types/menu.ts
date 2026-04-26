export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string;
  stock: number;
  popular?: boolean;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  total: number;
  customerName: string;
  customerPhone: string;
  address: string;
  paymentMethod: "cash" | "transfer";
  status: "pending" | "completed" | "cancelled";
  createdAt: string;
  notes?: string;
};

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  avatar?: string;
};

export type UserRole = "client" | "vendor";

export const categories: Category[] = [
  { id: "refrescos", name: "Refrescos", image: "/products/refrescos.jpg" },
  { id: "energizantes", name: "Energizantes", image: "/products/energy.jpg" },
  { id: "agua", name: "Agua", image: "/products/agua.jpg" },
  { id: "jugos", name: "Jugos", image: "/products/jugos.jpg" },
  { id: "smoothies", name: "Smoothies", image: "/products/smoothies.jpg" },
  { id: "te-helado", name: "Té Helado", image: "/products/iced-tea.jpg" },
  { id: "sodas", name: "Sodas Artesanales", image: "/products/sodas.jpg" },
  { id: "tropical", name: "Tropical", image: "/products/coconut.jpg" },
  { id: "deportivas", name: "Deportivas", image: "/products/sports.jpg" },
];

export const initialProducts: Product[] = [
  // Refrescos
  { id: "r1", name: "Cola Clásica", description: "Refrescante cola con burbujas perfectas. 355ml lata fría.", price: 45, categoryId: "refrescos", image: "/products/refrescos.jpg", stock: 50, popular: true },
  { id: "r2", name: "Naranja Fizz", description: "Sabor cítrico natural con gas suave. 500ml.", price: 55, categoryId: "refrescos", image: "/products/refrescos.jpg", stock: 40 },
  { id: "r3", name: "Limón Spark", description: "Limón fresco con un toque mentolado. 355ml.", price: 48, categoryId: "refrescos", image: "/products/refrescos.jpg", stock: 35 },
  // Energizantes
  { id: "e1", name: "Power Boost Original", description: "Energía instantánea con taurina y cafeína. 250ml.", price: 120, categoryId: "energizantes", image: "/products/energy.jpg", stock: 30, popular: true },
  { id: "e2", name: "Tropical Energy", description: "Sabor mango-piña con electrolitos. 500ml.", price: 150, categoryId: "energizantes", image: "/products/energy.jpg", stock: 25 },
  // Agua
  { id: "a1", name: "Agua Pura Natural", description: "Agua mineral natural sin sodio. 1.5L.", price: 35, categoryId: "agua", image: "/products/agua.jpg", stock: 100, popular: true },
  { id: "a2", name: "Agua con Gas", description: "Agua mineral con gas natural. 600ml.", price: 40, categoryId: "agua", image: "/products/agua.jpg", stock: 60 },
  { id: "a3", name: "Agua Sabor Limón", description: "Agua con extracto natural de limón. 500ml.", price: 50, categoryId: "agua", image: "/products/agua.jpg", stock: 45 },
  // Jugos
  { id: "j1", name: "Jugo de Naranja 100%", description: "Exprimido fresco, sin azúcar añadida. 400ml.", price: 85, categoryId: "jugos", image: "/products/jugos.jpg", stock: 25, popular: true },
  { id: "j2", name: "Jugo de Piña", description: "Piña dulce tropical recién exprimida. 400ml.", price: 90, categoryId: "jugos", image: "/products/jugos.jpg", stock: 20 },
  { id: "j3", name: "Jugo de Mora", description: "Mora negra antioxidante. 400ml.", price: 95, categoryId: "jugos", image: "/products/jugos.jpg", stock: 18 },
  // Smoothies
  { id: "s1", name: "Berry Blast", description: "Fresa, mora, arándano con yogurt griego. 500ml.", price: 140, categoryId: "smoothies", image: "/products/smoothies.jpg", stock: 15, popular: true },
  { id: "s2", name: "Tropical Green", description: "Mango, espinaca, plátano y leche de coco. 500ml.", price: 150, categoryId: "smoothies", image: "/products/smoothies.jpg", stock: 12 },
  // Té Helado
  { id: "t1", name: "Té Negro Limón", description: "Té negro infusionado con limón fresco. 500ml.", price: 75, categoryId: "te-helado", image: "/products/iced-tea.jpg", stock: 30, popular: true },
  { id: "t2", name: "Té Verde Miel", description: "Té verde matcha con miel natural. 500ml.", price: 85, categoryId: "te-helado", image: "/products/iced-tea.jpg", stock: 25 },
  { id: "t3", name: "Té de Durazno", description: "Té de hierbas con durazno maduro. 500ml.", price: 80, categoryId: "te-helado", image: "/products/iced-tea.jpg", stock: 28 },
  // Sodas Artesanales
  { id: "sa1", name: "Root Beer Artesanal", description: "Receta clásica con raíz de sasafrás. 355ml.", price: 110, categoryId: "sodas", image: "/products/sodas.jpg", stock: 20, popular: true },
  { id: "sa2", name: "Ginger Beer", description: "Jengibre picante fermentado naturalmente. 355ml.", price: 115, categoryId: "sodas", image: "/products/sodas.jpg", stock: 18 },
  // Tropical
  { id: "tr1", name: "Agua de Coco Fresca", description: "Coco verde 100% natural, directo del árbol. 330ml.", price: 100, categoryId: "tropical", image: "/products/coconut.jpg", stock: 22, popular: true },
  { id: "tr2", name: "Horchata Clásica", description: "Arroz, canela y leche condensada. 500ml.", price: 90, categoryId: "tropical", image: "/products/coconut.jpg", stock: 20 },
  // Deportivas
  { id: "d1", name: "Isotónico Naranja", description: "Recarga electrolítica post-entreno. 500ml.", price: 95, categoryId: "deportivas", image: "/products/sports.jpg", stock: 35, popular: true },
  { id: "d2", name: "Protein Shake", description: "Bebida proteica sabor vainilla. 400ml.", price: 130, categoryId: "deportivas", image: "/products/sports.jpg", stock: 15 },
];
