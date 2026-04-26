import { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { ArrowLeft, Smartphone, Banknote, CheckCircle, ShoppingBag } from "lucide-react";

interface CheckoutScreenProps {
  onBack: () => void;
}

export default function CheckoutScreen({ onBack }: CheckoutScreenProps) {
  const { items, totalPrice, addOrder } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "transfer" | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  if (items.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#0B162C] px-6">
        <ShoppingBag className="w-12 h-12 text-white/10 mb-3" />
        <p className="text-sm text-white/40">Tu carrito esta vacio</p>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="h-full flex flex-col items-center justify-center bg-[#0B162C] px-6">
        <div className="w-20 h-20 bg-[#00D4FF]/10 rounded-full flex items-center justify-center mb-5">
          <CheckCircle className="w-10 h-10 text-[#00D4FF]" />
        </div>
        <h2 className="text-xl font-bold text-white mb-1">Orden Confirmada!</h2>
        <p className="text-sm text-white/50 text-center mb-2">Pago: {paymentMethod === "cash" ? "Efectivo" : "Transferencia"}</p>
        <p className="text-lg text-[#00D4FF] font-bold">${totalPrice}</p>
        <button onClick={onBack} className="mt-6 px-6 py-2.5 bg-[#00D4FF] text-[#0B162C] rounded-xl text-sm font-semibold">Volver al inicio</button>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!paymentMethod) return;
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, "0") + ":" + now.getMinutes().toString().padStart(2, "0");
    const order = { id: "ORD-" + Date.now().toString().slice(-4), items: [...items], total: totalPrice, paymentMethod, status: "pending" as const, date: "Hoy, " + timeStr, customerName: "Cliente" };
    addOrder(order);
    setConfirmed(true);
  };

  return (
    <div className="h-full flex flex-col bg-[#0B162C]">
      <div className="px-5 pt-5 pb-3 flex items-center gap-3">
        <button onClick={onBack} className="w-9 h-9 bg-[#0F1D3A] rounded-xl flex items-center justify-center border border-[#00D4FF]/10"><ArrowLeft className="w-4 h-4 text-white" /></button>
        <h2 className="text-xl font-bold text-white">Checkout</h2>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10 mb-4">
          <h3 className="text-white text-sm font-semibold mb-3">Resumen</h3>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm"><span className="text-white">{item.name} x{item.quantity}</span><span className="text-white/50 font-medium">${item.price * item.quantity}</span></div>
            ))}
          </div>
          <div className="border-t border-white/10 mt-3 pt-3 flex justify-between font-bold text-white"><span>Total</span><span className="text-[#00D4FF]">${totalPrice}</span></div>
        </div>
        <h3 className="text-white text-sm font-semibold mb-3">Metodo de pago</h3>
        <div className="space-y-2.5">
          <button onClick={() => setPaymentMethod("cash")} className={`w-full bg-[#0F1D3A] rounded-2xl p-4 flex items-center gap-4 border transition-all ${paymentMethod === "cash" ? "border-[#00D4FF]/50" : "border-[#00D4FF]/10"}`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === "cash" ? "bg-[#00D4FF]" : "bg-[#0B162C]"}`}><Banknote className={`w-6 h-6 ${paymentMethod === "cash" ? "text-[#0B162C]" : "text-white/40"}`} /></div>
            <div className="text-left flex-1"><h4 className="text-white font-semibold text-sm">Efectivo</h4><p className="text-white/40 text-xs">Paga al recibir tu pedido</p></div>
            {paymentMethod === "cash" && <CheckCircle className="w-5 h-5 text-[#00D4FF]" />}
          </button>
          <button onClick={() => setPaymentMethod("transfer")} className={`w-full bg-[#0F1D3A] rounded-2xl p-4 flex items-center gap-4 border transition-all ${paymentMethod === "transfer" ? "border-[#00D4FF]/50" : "border-[#00D4FF]/10"}`}>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${paymentMethod === "transfer" ? "bg-[#00D4FF]" : "bg-[#0B162C]"}`}><Smartphone className={`w-6 h-6 ${paymentMethod === "transfer" ? "text-[#0B162C]" : "text-white/40"}`} /></div>
            <div className="text-left flex-1"><h4 className="text-white font-semibold text-sm">Transferencia</h4><p className="text-white/40 text-xs">Transferencia bancaria o P2P</p></div>
            {paymentMethod === "transfer" && <CheckCircle className="w-5 h-5 text-[#00D4FF]" />}
          </button>
        </div>
        <button onClick={handleConfirm} disabled={!paymentMethod} className={`w-full h-12 rounded-xl text-sm font-bold mt-6 transition-all ${paymentMethod ? "bg-[#00D4FF] text-[#0B162C] shadow-lg shadow-[#00D4FF]/20" : "bg-white/5 text-white/20 cursor-not-allowed"}`}>Confirmar Orden</button>
      </div>
    </div>
  );
}
