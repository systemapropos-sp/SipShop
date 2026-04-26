import { useState } from "react";
import { AuthProvider } from "./hooks/useAuth";
import { CartProvider, useCart } from "./hooks/useCart";
import { HomeScreen } from "./sections/HomeScreen";
import { CatalogScreen } from "./sections/CatalogScreen";
import { CartScreen } from "./sections/CartScreen";
import { CheckoutScreen } from "./sections/CheckoutScreen";
import { VendorScreen } from "./sections/VendorScreen";
import { QRModal } from "./components/QRModal";
import { Home, LayoutGrid, ShoppingCart, Store, QrCode } from "lucide-react";
import "./App.css";

type Tab = "home" | "catalog" | "cart" | "vendor";

function AppContent() {
  const [tab, setTab] = useState<Tab>("home");
  const [catalogCategory, setCatalogCategory] = useState<string | undefined>();
  const [showCheckout, setShowCheckout] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((s, i) => s + i.quantity, 0);

  const handleNavigate = (target: string, categoryId?: string) => {
    if (target === "catalog") {
      setCatalogCategory(categoryId);
      setTab("catalog");
    } else if (target === "cart") {
      setTab("cart");
    } else if (target === "checkout") {
      setShowCheckout(true);
    } else if (target === "home") {
      setTab("home");
    } else if (target === "vendor") {
      setTab("vendor");
    }
  };

  const handleBackFromCatalog = () => {
    setCatalogCategory(undefined);
    setTab("home");
  };

  const handleBackFromCheckout = () => {
    setShowCheckout(false);
  };

  const handleCheckoutComplete = () => {
    setShowCheckout(false);
    setTab("home");
  };

  const handleBackFromVendor = () => {
    setTab("home");
  };

  const navItems: { key: Tab; label: string; icon: typeof Home }[] = [
    { key: "home", label: "Inicio", icon: Home },
    { key: "catalog", label: "Catálogo", icon: LayoutGrid },
    { key: "cart", label: "Carrito", icon: ShoppingCart },
    { key: "vendor", label: "Vendedor", icon: Store },
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#FFF8F0] relative overflow-hidden">
      {/* Main Content */}
      <main className="min-h-full">
        {tab === "home" && <HomeScreen onNavigate={handleNavigate} onOpenQR={() => setShowQR(true)} />}
        {tab === "catalog" && <CatalogScreen initialCategory={catalogCategory} onBack={handleBackFromCatalog} />}
        {tab === "cart" && !showCheckout && <CartScreen onNavigate={handleNavigate} />}
        {tab === "cart" && showCheckout && (
          <CheckoutScreen onBack={handleBackFromCheckout} onComplete={handleCheckoutComplete} />
        )}
        {tab === "vendor" && <VendorScreen onBack={handleBackFromVendor} />}
      </main>

      {/* QR Floating Button */}
      <button
        onClick={() => setShowQR(true)}
        className="fixed bottom-20 right-4 w-12 h-12 rounded-full shadow-lg flex items-center justify-center z-30"
        style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)" }}
      >
        <QrCode size={20} className="text-white" />
      </button>

      {/* Bottom Navigation */}
      {!showCheckout && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#F0E6D6]">
          <div className="max-w-md mx-auto flex items-center justify-around px-2 py-2">
            {navItems.map((item) => {
              const isActive = tab === item.key && !(tab === "cart" && showCheckout);
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setShowCheckout(false);
                    setTab(item.key);
                  }}
                  className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors relative"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    isActive ? "bg-[#FFB800]/15" : ""
                  }`}>
                    <item.icon size={20} className={isActive ? "text-[#FFB800]" : "text-[#8B7E6A]"} />
                  </div>
                  <span className={`text-[10px] font-bold ${isActive ? "text-[#FFB800]" : "text-[#8B7E6A]"}`}>
                    {item.label}
                  </span>
                  {item.key === "cart" && cartCount > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#FF6B35] text-white text-[10px] font-bold flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      <QRModal open={showQR} onClose={() => setShowQR(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
