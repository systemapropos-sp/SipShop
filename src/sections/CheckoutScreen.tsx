import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { ArrowLeft, Banknote, CreditCard, MapPin, Phone, User, CheckCircle } from "lucide-react";

interface CheckoutScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export function CheckoutScreen({ onBack, onComplete }: CheckoutScreenProps) {
  const { items, addOrder, clearCart } = useCart();
  const { customers } = useAuth();
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const [customerName, setCustomerName] = useState(customers[0]?.name || "");
  const [customerPhone, setCustomerPhone] = useState(customers[0]?.phone || "");
  const [address, setAddress] = useState(customers[0]?.address || "");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "transfer">("cash");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const grandTotal = total;

  const handleSubmit = () => {
    if (!customerName || !customerPhone) return;
    addOrder({
      items: [...items],
      total: grandTotal,
      customerName,
      customerPhone,
      address,
      paymentMethod,
      notes,
    });
    clearCart();
    setDone(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  if (done) {
    return (
      <div className="min-h-full flex flex-col items-center justify-center px-6 pb-24">
        <div className="w-20 h-20 rounded-full bg-[#7ED321]/15 flex items-center justify-center mb-4 animate-bounce">
          <CheckCircle size={40} className="text-[#7ED321]" />
        </div>
        <h2 className="text-xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>¡Pedido realizado!</h2>
        <p className="text-sm text-[#8B7E6A] text-center mt-1">Tu pedido está en camino</p>
      </div>
    );
  }

  return (
    <div className="min-h-full pb-32">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#FFF8F0]/95 backdrop-blur-md px-4 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#2D2319]">
            <ArrowLeft size={18} />
          </button>
          <h1 className="text-xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Checkout</h1>
        </div>
      </div>

      <div className="px-4 mt-2 space-y-4">
        {/* Order summary */}
        <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
          <h2 className="text-sm font-bold text-[#2D2319] mb-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-[#FFB800]/10 flex items-center justify-center">
              <span className="text-xs font-bold text-[#FFB800]">{items.reduce((s, i) => s + i.quantity, 0)}</span>
            </div>
            Resumen del pedido
          </h2>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.product.id} className="flex items-center justify-between text-sm">
                <span className="text-[#2D2319]">{item.quantity}x {item.product.name}</span>
                <span className="font-semibold text-[#2D2319]">${item.product.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#F0E6D6] mt-3 pt-3 flex items-center justify-between">
            <span className="text-sm font-bold text-[#2D2319]">Total</span>
            <span className="text-lg font-extrabold text-[#FF6B35]" style={{ fontFamily: "var(--font-heading)" }}>${grandTotal}</span>
          </div>
        </div>

        {/* Customer info */}
        <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
          <h2 className="text-sm font-bold text-[#2D2319] mb-3">Datos de entrega</h2>
          <div className="space-y-3">
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
              <input
                type="text"
                placeholder="Nombre completo"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-11 pl-9 pr-4 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800]"
              />
            </div>
            <div className="relative">
              <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
              <input
                type="tel"
                placeholder="Teléfono"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full h-11 pl-9 pr-4 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800]"
              />
            </div>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
              <input
                type="text"
                placeholder="Dirección de entrega"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full h-11 pl-9 pr-4 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800]"
              />
            </div>
          </div>
        </div>

        {/* Payment method */}
        <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
          <h2 className="text-sm font-bold text-[#2D2319] mb-3">Método de pago</h2>
          <div className="flex gap-3">
            <button
              onClick={() => setPaymentMethod("cash")}
              className={`flex-1 h-14 rounded-xl border-2 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                paymentMethod === "cash" ? "border-[#FFB800] bg-[#FFF0D6]" : "border-[#F0E6D6] bg-white"
              }`}
            >
              <Banknote size={18} className={paymentMethod === "cash" ? "text-[#FFB800]" : "text-[#8B7E6A]"} />
              <span className={`text-xs font-bold ${paymentMethod === "cash" ? "text-[#FFB800]" : "text-[#8B7E6A]"}`}>Efectivo</span>
            </button>
            <button
              onClick={() => setPaymentMethod("transfer")}
              className={`flex-1 h-14 rounded-xl border-2 flex flex-col items-center justify-center gap-0.5 transition-colors ${
                paymentMethod === "transfer" ? "border-[#FFB800] bg-[#FFF0D6]" : "border-[#F0E6D6] bg-white"
              }`}
            >
              <CreditCard size={18} className={paymentMethod === "transfer" ? "text-[#FFB800]" : "text-[#8B7E6A]"} />
              <span className={`text-xs font-bold ${paymentMethod === "transfer" ? "text-[#FFB800]" : "text-[#8B7E6A]"}`}>Transferencia</span>
            </button>
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
          <h2 className="text-sm font-bold text-[#2D2319] mb-3">Notas adicionales</h2>
          <textarea
            placeholder="Instrucciones especiales..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full p-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800] resize-none"
          />
        </div>
      </div>

      {/* Submit button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#F0E6D6] px-4 py-3 z-10">
        <button
          onClick={handleSubmit}
          disabled={!customerName || !customerPhone}
          className="w-full h-14 rounded-xl text-white font-bold text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)", fontFamily: "var(--font-heading)" }}
        >
          Confirmar pedido — ${grandTotal}
        </button>
      </div>
    </div>
  );
}
