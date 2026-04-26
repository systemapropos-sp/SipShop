import { useState, useMemo } from "react";
import { useCart } from "../hooks/useCart";
import { categories, type Product } from "../types/menu";
import { Search, Plus, Minus, SlidersHorizontal, ArrowLeft } from "lucide-react";

interface CatalogScreenProps {
  initialCategory?: string;
  onBack: () => void;
}

export function CatalogScreen({ initialCategory, onBack }: CatalogScreenProps) {
  const { products, addItem, items, updateQuantity } = useCart();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | "all">(initialCategory || "all");
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === "all" || p.categoryId === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, search, activeCategory]);

  const getQty = (productId: string) => items.find((i) => i.product.id === productId)?.quantity || 0;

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
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#FFF8F0]/95 backdrop-blur-md px-4 pt-4 pb-3">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#2D2319]">
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Catálogo</h1>
        </div>
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
          <input
            type="text"
            placeholder="Buscar bebidas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-9 pr-4 rounded-xl bg-white border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800] focus:ring-1 focus:ring-[#FFB800]"
          />
        </div>
        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button
            onClick={() => setActiveCategory("all")}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              activeCategory === "all"
                ? "bg-[#FFB800] text-white"
                : "bg-white text-[#8B7E6A] border border-[#F0E6D6]"
            }`}
          >
            <span className="flex items-center gap-1">
              <SlidersHorizontal size={12} /> Todos
            </span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === cat.id
                  ? "bg-[#FFB800] text-white"
                  : "bg-white text-[#8B7E6A] border border-[#F0E6D6]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="px-4 mt-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-[#8B7E6A]">
            <Search size={40} className="mb-3 opacity-40" />
            <p className="text-sm font-medium">No se encontraron productos</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((product) => {
              const qty = getQty(product.id);
              return (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#F0E6D6]">
                  <div className="relative h-32">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    {product.popular && (
                      <div className="absolute top-2 left-2 bg-[#FFB800] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        POPULAR
                      </div>
                    )}
                    {product.stock <= 10 && (
                      <div className="absolute top-2 right-2 bg-[#FF6B35] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        POCO STOCK
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-bold text-[#2D2319] truncate">{product.name}</h3>
                    <p className="text-[#8B7E6A] text-xs line-clamp-2 mt-0.5 h-8">{product.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-[#FF6B35] font-extrabold text-sm">${product.price}</span>
                      {qty > 0 ? (
                        <div className="flex items-center gap-2 bg-[#FFF0D6] rounded-full px-2 py-1">
                          <button
                            onClick={() => updateQuantity(product.id, qty - 1)}
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#2D2319] shadow-sm"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-bold text-[#2D2319] w-4 text-center">{qty}</span>
                          <button
                            onClick={() => updateQuantity(product.id, qty + 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white shadow-sm"
                            style={{ background: "#FFB800" }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAdd(product)}
                          className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                          style={{ background: addedIds.has(product.id) ? "#7ED321" : "#FFB800" }}
                        >
                          {addedIds.has(product.id) ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            <Plus size={16} className="text-white" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
