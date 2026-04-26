import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { ShoppingBag, Truck, Shield, Zap, ChevronRight, QrCode, User } from "lucide-react";

export default function HomeScreen({ onNavigate, onOpenQr }: { onNavigate: (tab: string) => void; onOpenQr: () => void }) {
  const { addItem, products } = useCart();
  const { setRole } = useAuth();
  const popular = products.filter((p) => p.popular);

  return (
    <div className="h-full overflow-y-auto no-scrollbar bg-[#0B162C]">
      <div className="relative h-48 bg-[#0F1D3A] rounded-b-3xl overflow-hidden">
        <img src="/hero-bg.jpg" alt="DrinkVault" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B162C]/95 via-[#0B162C]/80 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center p-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[#00D4FF] text-[10px] font-bold tracking-widest uppercase mb-1 block">Licores & Bebidas</span>
              <h2 className="text-white text-2xl font-bold leading-tight" style={{ fontFamily: 'DM Sans, sans-serif' }}>DrinkVault</h2>
              <p className="text-white/50 text-xs mt-1 max-w-[200px]">Bebidas premium a tu puerta</p>
            </div>
            <button onClick={onOpenQr} className="w-10 h-10 bg-[#00D4FF]/10 rounded-xl flex items-center justify-center border border-[#00D4FF]/20">
              <QrCode className="w-5 h-5 text-[#00D4FF]" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-28 space-y-6">
        <button onClick={() => setRole("vendor")} className="w-full bg-[#0F1D3A] rounded-2xl p-4 flex items-center gap-3 border border-[#00D4FF]/10 hover:border-[#00D4FF]/30 transition-colors">
          <div className="w-10 h-10 bg-[#00D4FF]/10 rounded-xl flex items-center justify-center">
            <User className="w-5 h-5 text-[#00D4FF]" />
          </div>
          <div className="text-left flex-1">
            <h4 className="text-white text-sm font-semibold">Modo Cliente</h4>
            <p className="text-white/40 text-xs">Toca para cambiar a modo vendedor</p>
          </div>
          <ChevronRight className="w-4 h-4 text-white/20" />
        </button>

        <div className="flex gap-2.5">
          {[{ icon: Truck, label: "Envio gratis", sub: "+ $800" }, { icon: Shield, label: "Garantia", sub: "30 dias" }, { icon: Zap, label: "Entrega", sub: "Express" }].map((feat, i) => (
            <div key={i} className="flex-1 bg-[#0F1D3A] rounded-2xl p-3 flex flex-col items-center text-center gap-1 border border-[#00D4FF]/10">
              <feat.icon className="w-4 h-4 text-[#00D4FF]" />
              <span className="text-white text-[11px] font-semibold">{feat.label}</span>
              <span className="text-white/40 text-[9px]">{feat.sub}</span>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-white text-base font-bold mb-3" style={{ fontFamily: 'DM Sans, sans-serif' }}>Categorias</h3>
          <div className="grid grid-cols-5 gap-2">
            {[{ name: "Cerveza", img: "/products/cerveza.jpg" }, { name: "Vino", img: "/products/vino.jpg" }, { name: "Whisky", img: "/products/whisky.jpg" }, { name: "Ron", img: "/products/ron.jpg" }, { name: "Vodka", img: "/products/vodka.jpg" }].map((cat) => (
              <button key={cat.name} onClick={() => onNavigate("catalog")} className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-[#0F1D3A] ring-1 ring-[#00D4FF]/10">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] text-white/50 font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white text-base font-bold" style={{ fontFamily: 'DM Sans, sans-serif' }}>Populares</h3>
            <button onClick={() => onNavigate("catalog")} className="text-[#00D4FF] text-xs font-semibold flex items-center gap-0.5">Ver todo <ChevronRight className="w-3.5 h-3.5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {popular.map((product) => (
              <div key={product.id} className="bg-[#0F1D3A] rounded-2xl overflow-hidden border border-[#00D4FF]/10">
                <div className="relative aspect-square">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  <button onClick={() => addItem(product)} className="absolute bottom-2 right-2 w-8 h-8 bg-[#00D4FF] hover:bg-[#00BBE0] rounded-full flex items-center justify-center shadow-md shadow-[#00D4FF]/20 transition-colors">
                    <ShoppingBag className="w-4 h-4 text-[#0B162C]" />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="text-white text-sm font-semibold truncate">{product.name}</h4>
                  <p className="text-white/30 text-[10px] line-clamp-2 mt-0.5">{product.description}</p>
                  <span className="text-[#00D4FF] font-bold text-sm mt-1 block">${product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
