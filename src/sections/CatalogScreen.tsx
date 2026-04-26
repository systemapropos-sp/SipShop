import { useState } from "react";
import { categories } from "@/types/menu";
import { useCart } from "@/hooks/useCart";
import { Search, ShoppingBag, Minus, Plus } from "lucide-react";

export default function CatalogScreen() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const { products, addItem, items, updateQuantity } = useCart();
  const filtered = products.filter((p) => activeCategory === "all" || p.category === activeCategory).filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
  const getQty = (id: string) => items.find((i) => i.id === id)?.quantity || 0;

  return (
    <div className="h-full flex flex-col bg-[#0B162C]">
      <div className="px-5 pt-5 pb-3 bg-[#0F1D3A] shadow-sm">
        <h2 className="text-white text-xl font-bold">Catalogo</h2>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input type="text" placeholder="Buscar bebidas..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full h-10 bg-[#0B162C] rounded-xl pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button onClick={() => setActiveCategory("all")} className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === "all" ? "bg-[#00D4FF] text-[#0B162C]" : "bg-[#0B162C] text-white/50 border border-[#00D4FF]/10"}`}>Todo</button>
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${activeCategory === cat.id ? "bg-[#00D4FF] text-[#0B162C]" : "bg-[#0B162C] text-white/50 border border-[#00D4FF]/10"}`}>{cat.name}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-28 no-scrollbar">
        <div className="grid grid-cols-2 gap-3 pt-4">
          {filtered.map((product) => {
            const qty = getQty(product.id);
            return (
              <div key={product.id} className="bg-[#0F1D3A] rounded-2xl overflow-hidden border border-[#00D4FF]/10 flex flex-col">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {product.stock <= 15 && <div className="absolute top-2 left-2 bg-red-500/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">{product.stock} restantes</div>}
                </div>
                <div className="p-3 flex flex-col flex-1">
                  <h3 className="text-white text-sm font-semibold leading-tight">{product.name}</h3>
                  <p className="text-white/30 text-[10px] leading-snug line-clamp-2 mt-0.5 flex-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#00D4FF] font-bold text-sm">${product.price}</span>
                    {qty === 0 ? (
                      <button onClick={() => addItem(product)} className="w-8 h-8 bg-[#00D4FF] hover:bg-[#00BBE0] rounded-full flex items-center justify-center shadow-sm transition-colors"><ShoppingBag className="w-4 h-4 text-[#0B162C]" /></button>
                    ) : (
                      <div className="flex items-center gap-1 bg-white/5 rounded-full px-1.5 py-1">
                        <button onClick={() => updateQuantity(product.id, qty - 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-[#0B162C] text-[#00D4FF]"><Minus className="w-3 h-3" /></button>
                        <span className="text-xs font-bold text-white w-3 text-center">{qty}</span>
                        <button onClick={() => updateQuantity(product.id, qty + 1)} className="w-5 h-5 flex items-center justify-center rounded-full bg-[#0B162C] text-[#00D4FF]"><Plus className="w-3 h-3" /></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
