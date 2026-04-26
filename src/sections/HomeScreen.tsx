import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { categories, type Product } from "../types/menu";
import { Star, ShoppingCart, Plus, Sparkles } from "lucide-react";

interface HomeScreenProps {
  onNavigate: (tab: string, categoryId?: string) => void;
  onOpenQR: () => void;
}

export function HomeScreen({ onNavigate, onOpenQR }: HomeScreenProps) {
  const { products, addItem } = useCart();
  const popularProducts = products.filter((p) => p.popular).slice(0, 6);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const handleAdd = (product: Product) => {
    addItem(product);
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  return (
    <div className="min-h-full pb-24">
      {/* Hero */}
      <div className="relative h-52 overflow-hidden rounded-b-[2rem]">
        <img src="/hero-bg.jpg" alt="SipShop" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D2319]/70 via-[#2D2319]/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-[#FFB800] flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <span className="text-[#FFB800] text-xs font-bold uppercase tracking-wider">SipShop</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Bebidas que refrescan<br />tu día
          </h1>
          <p className="text-white/80 text-sm mt-1">Refrescos, jugos, energizantes y más</p>
        </div>
        <button
          onClick={onOpenQR}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"
        >
          <ShoppingCart size={18} className="text-white" />
        </button>
      </div>

      {/* Categories */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Categorías</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onNavigate("catalog", cat.id)}
              className="flex flex-col items-center gap-2 min-w-[72px] shrink-0 group"
            >
              <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md group-active:scale-95 transition-transform border-2 border-transparent group-hover:border-[#FFB800]">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-semibold text-[#2D2319] text-center leading-tight">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Products */}
      <div className="px-4 mt-6">
        <div className="flex items-center gap-2 mb-3">
          <Star size={18} className="text-[#FFB800] fill-[#FFB800]" />
          <h2 className="text-lg font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Más Pedidos</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {popularProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#F0E6D6] active:scale-[0.98] transition-transform"
              onClick={() => onNavigate("catalog", product.categoryId)}
            >
              <div className="relative h-28">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                {product.popular && (
                  <div className="absolute top-2 left-2 bg-[#FFB800] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    POPULAR
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-sm font-bold text-[#2D2319] truncate">{product.name}</h3>
                <p className="text-[#8B7E6A] text-xs line-clamp-1 mt-0.5">{product.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[#FF6B35] font-extrabold text-sm">${product.price}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdd(product);
                    }}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: addedIds.has(product.id) ? "#7ED321" : "#FFB800" }}
                  >
                    {addedIds.has(product.id) ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <Plus size={14} className="text-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promo Banner */}
      <div className="px-4 mt-6 mb-4">
        <div className="rounded-2xl overflow-hidden relative h-28">
          <img src="/products/smoothies.jpg" alt="Promo" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FFB800]/90 to-[#FF6B35]/70" />
          <div className="absolute inset-0 flex flex-col justify-center px-5">
            <span className="text-white/90 text-xs font-bold uppercase tracking-wider">Promoción</span>
            <p className="text-white font-extrabold text-base mt-0.5" style={{ fontFamily: "var(--font-heading)" }}>
              2 Smoothies por $250
            </p>
            <button
              onClick={() => onNavigate("catalog", "smoothies")}
              className="mt-2 bg-white text-[#FF6B35] text-xs font-bold px-3 py-1.5 rounded-full w-fit"
            >
              Ver oferta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
