export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  popular?: boolean;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: "cerveza", name: "Cerveza" },
  { id: "vino", name: "Vino" },
  { id: "whisky", name: "Whisky" },
  { id: "ron", name: "Ron" },
  { id: "vodka", name: "Vodka" },
  { id: "coctel", name: "Coctel" },
  { id: "gin", name: "Gin" },
  { id: "tequila", name: "Tequila" },
  { id: "champagne", name: "Champagne" },
];

export const products: Product[] = [
  {
    id: "cerveza-craft",
    name: "Pack Craft Beer x6",
    description: "6 cervezas artesanales surtidas, 355ml c/u",
    price: 450,
    image: "/products/cerveza.jpg",
    category: "cerveza",
    stock: 30,
    popular: true,
  },
  {
    id: "vino-malbec",
    name: "Malbec Reserva 750ml",
    description: "Vino tinto Malbec reserva, cosecha 2022",
    price: 650,
    image: "/products/vino.jpg",
    category: "vino",
    stock: 18,
    popular: true,
  },
  {
    id: "whisky-12",
    name: "Whisky 12 Años 750ml",
    description: "Whisky single malt, 12 años de añejo",
    price: 1800,
    image: "/products/whisky.jpg",
    category: "whisky",
    stock: 12,
    popular: true,
  },
  {
    id: "ron-anejo",
    name: "Ron Añejo Premium 750ml",
    description: "Ron caribeño añejo 7 años, caja de regalo",
    price: 1200,
    image: "/products/ron.jpg",
    category: "ron",
    stock: 20,
  },
  {
    id: "vodka-premium",
    name: "Vodka Premium 1L",
    description: "Vodka premium destilado 5 veces, cristalino",
    price: 950,
    image: "/products/vodka.jpg",
    category: "vodka",
    stock: 25,
  },
  {
    id: "mixers-pack",
    name: "Pack Mixologia",
    description: "Tonic, ginger beer, jugos naturales, bitters",
    price: 380,
    image: "/products/mixers.jpg",
    category: "coctel",
    stock: 35,
    popular: true,
  },
  {
    id: "tequila-reposado",
    name: "Tequila Reposado 750ml",
    description: "Tequila 100% agave reposado, barrica de roble",
    price: 850,
    image: "/products/tequila.jpg",
    category: "tequila",
    stock: 15,
    popular: true,
  },
  {
    id: "champagne-brut",
    name: "Champagne Brut 750ml",
    description: "Champagne brut frances, ideal celebraciones",
    price: 2200,
    image: "/products/champagne.jpg",
    category: "champagne",
    stock: 8,
  },
  {
    id: "gin-botanical",
    name: "Gin Botanical 750ml",
    description: "Gin artesanal con botánicos locales, 42% alc",
    price: 750,
    image: "/products/gin.jpg",
    category: "gin",
    stock: 22,
  },
];
