import { useCart } from "../hooks/useCart";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";

interface CartScreenProps {
  onNavigate: (tab: string) => void;
}

export function CartScreen({ onNavigate }: CartScreenProps) {
  const { items, updateQuantity, removeItem, clearCart } = useCart();
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center px-6 pb-24">
        <div className="w-20 h-20 rounded-full bg-[#FFF0D6] flex items-center justify-center mb-4">
          <ShoppingBag size={32} className="text-[#FFB800]" />
        </div>
        <h2 className="text-lg font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Tu carrito está vacío</h2>
        <p className="text-sm text-[#8B7E6A] text-center mt-1 mb-6">Agrega bebidas refrescantes para empezar tu pedido</p>
        <button
          onClick={() => onNavigate("catalog")}
          className="h-12 px-6 rounded-full text-white font-bold text-sm flex items-center gap-2"
          style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)", fontFamily: "var(--font-heading)" }}
        >
          Explorar catálogo <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full pb-32">
      <div className="px-4 pt-5 pb-3">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Carrito ({count})</h1>
          <button onClick={clearCart} className="text-xs font-semibold text-[#FF6B35] px-3 py-1.5 rounded-full bg-[#FF6B35]/10">
            Vaciar
          </button>
        </div>
      </div>

      <div className="px-4 space-y-3">
        {items.map((item) => (
          <div key={item.product.id} className="bg-white rounded-2xl p-3 flex gap-3 border border-[#F0E6D6] shadow-sm">
            <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-xl object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-[#2D2319] truncate">{item.product.name}</h3>
              <p className="text-[#8B7E6A] text-xs mt-0.5">${item.product.price} c/u</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center gap-2 bg-[#FFF0D6] rounded-full px-2 py-1">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#2D2319] shadow-sm"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-sm font-bold text-[#2D2319] w-4 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="w-6 h-6 rounded-full bg-[#FFB800] flex items-center justify-center text-white shadow-sm"
                  >
                    <Plus size={12} />
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="flex flex-col justify-between items-end shrink-0">
              <span className="text-[#FF6B35] font-extrabold text-sm">${item.product.price * item.quantity}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Total sticky bottom */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-[#F0E6D6] px-4 py-3 z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-[#8B7E6A]">Subtotal</span>
          <span className="text-sm font-semibold text-[#2D2319]">${total}</span>
        </div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-bold text-[#2D2319]">Total</span>
          <span className="text-xl font-extrabold text-[#FF6B35]" style={{ fontFamily: "var(--font-heading)" }}>${total}</span>
        </div>
        <button
          onClick={() => onNavigate("checkout")}
          className="w-full h-12 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2"
          style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)", fontFamily: "var(--font-heading)" }}
        >
          Proceder al pago <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
