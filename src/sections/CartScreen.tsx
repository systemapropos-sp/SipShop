import { useCart } from "@/hooks/useCart";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, CreditCard } from "lucide-react";

interface CartScreenProps {
  onCheckout: () => void;
}

export default function CartScreen({ onCheckout }: CartScreenProps) {
  const { items, updateQuantity, totalPrice, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center px-6 bg-[#0B162C]">
        <div className="w-20 h-20 bg-[#00D4FF]/10 rounded-full flex items-center justify-center mb-5">
          <ShoppingBag className="w-9 h-9 text-[#00D4FF]" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Carrito vacio</h2>
        <p className="text-sm text-white/40 text-center max-w-[240px]">Agrega bebidas de nuestro catalogo</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0B162C]">
      <div className="px-5 pt-5 pb-3 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Tu Carrito</h2>
          <p className="text-xs text-white/40 mt-0.5">{items.length} productos</p>
        </div>
        <button onClick={clearCart} className="text-red-500 text-xs font-semibold flex items-center gap-1 px-3 py-1.5 rounded-full bg-red-500/10">
          <Trash2 className="w-3 h-3" /> Vaciar
        </button>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-4 no-scrollbar">
        <div className="space-y-3 pt-1">
          {items.map((item) => (
            <div key={item.id} className="bg-[#0F1D3A] rounded-2xl p-3.5 flex gap-3.5 border border-[#00D4FF]/10">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-semibold text-white text-sm">{item.name}</h3>
                  <p className="text-[11px] text-white/40">${item.price} c/u</p>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <div className="flex items-center gap-1.5 bg-white/5 rounded-full px-1.5 py-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0B162C] text-[#00D4FF]"><Minus className="w-3 h-3" /></button>
                    <span className="text-sm font-bold text-white w-5 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0B162C] text-[#00D4FF]"><Plus className="w-3 h-3" /></button>
                  </div>
                  <span className="font-bold text-[#00D4FF] text-sm">${item.price * item.quantity}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10">
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between text-white/50"><span>Subtotal</span><span className="text-white/80">${totalPrice}</span></div>
            <div className="flex justify-between text-white/50"><span>Envio</span><span className="text-[#00D4FF] font-semibold">Gratis</span></div>
            <div className="border-t border-white/10 pt-2.5 flex justify-between text-white font-bold text-base"><span>Total</span><span>${totalPrice}</span></div>
          </div>
        </div>
      </div>
      <div className="px-5 pb-6 pt-2 bg-gradient-to-t from-[#0B162C] via-[#0B162C] to-transparent">
        <button onClick={onCheckout} className="w-full h-12 bg-[#00D4FF] hover:bg-[#00BBE0] text-[#0B162C] font-bold rounded-xl text-sm shadow-lg shadow-[#00D4FF]/20 flex items-center justify-center transition-colors">
          <CreditCard className="w-4 h-4 mr-2" /> Proceder al Pago <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
}
