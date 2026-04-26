import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { categories, type Product } from "../types/menu";
import {
  LayoutDashboard, Package, Users, ClipboardList, ArrowLeft,
  Plus, Search, Trash2, Edit3, CheckCircle, XCircle, Clock, Save, X
} from "lucide-react";

type VendorTab = "dashboard" | "products" | "customers" | "orders";

interface VendorScreenProps {
  onBack: () => void;
}

export function VendorScreen({ onBack }: VendorScreenProps) {
  const { role, setRole } = useAuth();
  const { products, orders, addProduct, updateProduct, removeProduct, completeOrder, cancelOrder } = useCart();
  const { customers, addCustomer, updateCustomer, removeCustomer } = useAuth();
  const [tab, setTab] = useState<VendorTab>("dashboard");
  const [search, setSearch] = useState("");

  // Product form state
  const [editingProduct, setEditingProduct] = useState<Partial<Product> & { id?: string } | null>(null);
  const [productImageFile, setProductImageFile] = useState<string>("");

  // Customer form state
  const [editingCustomer, setEditingCustomer] = useState<{ id?: string; name: string; phone: string; email: string; address: string } | null>(null);
  const [customerAvatarFile, setCustomerAvatarFile] = useState<string>("");

  if (role !== "vendor") {
    return (
      <div className="min-h-full flex flex-col items-center justify-center px-6 pb-24">
        <div className="w-16 h-16 rounded-full bg-[#FFB800]/10 flex items-center justify-center mb-4">
          <LayoutDashboard size={28} className="text-[#FFB800]" />
        </div>
        <h2 className="text-lg font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Modo Vendedor</h2>
        <p className="text-sm text-[#8B7E6A] text-center mt-1 mb-6">Activa el modo vendedor para gestionar tu tienda</p>
        <button
          onClick={() => setRole("vendor")}
          className="h-12 px-6 rounded-full text-white font-bold text-sm"
          style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)", fontFamily: "var(--font-heading)" }}
        >
          Activar modo vendedor
        </button>
      </div>
    );
  }

  const totalSales = orders.filter((o) => o.status === "completed").reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const totalProducts = products.length;
  const totalCustomers = customers.length;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setter(url);
    }
  };

  return (
    <div className="min-h-full pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#FFF8F0]/95 backdrop-blur-md px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center text-[#2D2319]">
              <ArrowLeft size={18} />
            </button>
            <h1 className="text-xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>Panel Vendedor</h1>
          </div>
          <button
            onClick={() => setRole("client")}
            className="text-xs font-bold text-[#FF6B35] px-3 py-1.5 rounded-full bg-[#FF6B35]/10"
          >
            Salir
          </button>
        </div>
      </div>

      {/* Vendor Navigation */}
      <div className="px-4 mt-2">
        <div className="grid grid-cols-4 gap-2">
          {[
            { key: "dashboard" as VendorTab, label: "Resumen", icon: LayoutDashboard },
            { key: "products" as VendorTab, label: "Productos", icon: Package },
            { key: "customers" as VendorTab, label: "Clientes", icon: Users },
            { key: "orders" as VendorTab, label: "Pedidos", icon: ClipboardList },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex flex-col items-center gap-1 py-2.5 rounded-xl transition-colors ${
                tab === t.key ? "bg-[#FFB800] text-white" : "bg-white text-[#8B7E6A] border border-[#F0E6D6]"
              }`}
            >
              <t.icon size={18} />
              <span className="text-[10px] font-bold">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dashboard */}
      {tab === "dashboard" && (
        <div className="px-4 mt-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#FFB800]/10 flex items-center justify-center mb-2">
                <LayoutDashboard size={20} className="text-[#FFB800]" />
              </div>
              <p className="text-2xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>${totalSales}</p>
              <p className="text-xs text-[#8B7E6A] font-medium">Ventas totales</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/10 flex items-center justify-center mb-2">
                <ClipboardList size={20} className="text-[#FF6B35]" />
              </div>
              <p className="text-2xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>{pendingOrders}</p>
              <p className="text-xs text-[#8B7E6A] font-medium">Pedidos pendientes</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#7ED321]/10 flex items-center justify-center mb-2">
                <Package size={20} className="text-[#7ED321]" />
              </div>
              <p className="text-2xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>{totalProducts}</p>
              <p className="text-xs text-[#8B7E6A] font-medium">Productos</p>
            </div>
            <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#00A8E8]/10 flex items-center justify-center mb-2">
                <Users size={20} className="text-[#00A8E8]" />
              </div>
              <p className="text-2xl font-extrabold text-[#2D2319]" style={{ fontFamily: "var(--font-heading)" }}>{totalCustomers}</p>
              <p className="text-xs text-[#8B7E6A] font-medium">Clientes</p>
            </div>
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
            <h2 className="text-sm font-bold text-[#2D2319] mb-3">Pedidos recientes</h2>
            <div className="space-y-2">
              {orders.slice(0, 4).map((order) => (
                <div key={order.id} className="flex items-center justify-between py-2 border-b border-[#F0E6D6] last:border-0">
                  <div>
                    <p className="text-sm font-semibold text-[#2D2319]">{order.customerName}</p>
                    <p className="text-xs text-[#8B7E6A]">{order.items.length} productos — {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-[#2D2319]">${order.total}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      order.status === "completed" ? "bg-[#7ED321]/15 text-[#7ED321]" :
                      order.status === "cancelled" ? "bg-red-100 text-red-600" :
                      "bg-[#FFB800]/15 text-[#FFB800]"
                    }`}>
                      {order.status === "completed" ? "Completado" : order.status === "cancelled" ? "Cancelado" : "Pendiente"}
                    </span>
                  </div>
                </div>
              ))}
              {orders.length === 0 && <p className="text-sm text-[#8B7E6A] text-center py-4">Sin pedidos aún</p>}
            </div>
          </div>
        </div>
      )}

      {/* Products */}
      {tab === "products" && (
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <div className="relative flex-1 mr-3">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-xl bg-white border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800]"
              />
            </div>
            <button
              onClick={() => {
                setEditingProduct({ name: "", description: "", price: 0, categoryId: categories[0].id, image: "/products/refrescos.jpg", stock: 0 });
                setProductImageFile("");
              }}
              className="w-10 h-10 rounded-xl bg-[#FFB800] flex items-center justify-center text-white shrink-0"
            >
              <Plus size={20} />
            </button>
          </div>

          {editingProduct && (
            <div className="bg-white rounded-2xl p-4 border border-[#FFB800] shadow-sm mb-3">
              <h3 className="text-sm font-bold text-[#2D2319] mb-3">{editingProduct.id ? "Editar" : "Nuevo"} producto</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Nombre"
                  value={editingProduct.name || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                />
                <textarea
                  placeholder="Descripción"
                  value={editingProduct.description || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800] resize-none"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Precio"
                    value={editingProduct.price || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                    className="w-1/2 h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                  />
                  <input
                    type="number"
                    placeholder="Stock"
                    value={editingProduct.stock || ""}
                    onChange={(e) => setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })}
                    className="w-1/2 h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                  />
                </div>
                <select
                  value={editingProduct.categoryId || categories[0].id}
                  onChange={(e) => setEditingProduct({ ...editingProduct, categoryId: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                >
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <div>
                  <label className="text-xs font-semibold text-[#8B7E6A] mb-1 block">Imagen del producto</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setProductImageFile)}
                    className="text-sm text-[#2D2319]"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (!editingProduct.name || !editingProduct.price) return;
                      const img = productImageFile || editingProduct.image || "/products/refrescos.jpg";
                      if (editingProduct.id) {
                        updateProduct(editingProduct.id, { ...editingProduct, image: img });
                      } else {
                        addProduct({ ...editingProduct, image: img } as Omit<Product, "id">);
                      }
                      setEditingProduct(null);
                      setProductImageFile("");
                    }}
                    className="flex-1 h-10 rounded-xl bg-[#FFB800] text-white font-bold text-sm flex items-center justify-center gap-1"
                  >
                    <Save size={14} /> Guardar
                  </button>
                  <button
                    onClick={() => { setEditingProduct(null); setProductImageFile(""); }}
                    className="flex-1 h-10 rounded-xl bg-[#F0E6D6] text-[#2D2319] font-bold text-sm flex items-center justify-center gap-1"
                  >
                    <X size={14} /> Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            {products
              .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
              .map((product) => (
                <div key={product.id} className="bg-white rounded-2xl p-3 flex gap-3 border border-[#F0E6D6] shadow-sm">
                  <img src={product.image} alt={product.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#2D2319] truncate">{product.name}</h3>
                    <p className="text-xs text-[#8B7E6A]">{categories.find((c) => c.id === product.categoryId)?.name} • Stock: {product.stock}</p>
                    <p className="text-sm font-bold text-[#FF6B35] mt-0.5">${product.price}</p>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => { setEditingProduct({ ...product }); setProductImageFile(""); }}
                      className="w-8 h-8 rounded-full bg-[#FFB800]/10 flex items-center justify-center text-[#FFB800]"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => removeProduct(product.id)}
                      className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Customers */}
      {tab === "customers" && (
        <div className="px-4 mt-4">
          <div className="flex items-center justify-between mb-3">
            <div className="relative flex-1 mr-3">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B7E6A]" />
              <input
                type="text"
                placeholder="Buscar clientes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pl-9 pr-4 rounded-xl bg-white border border-[#F0E6D6] text-sm text-[#2D2319] placeholder:text-[#B5A99A] focus:outline-none focus:border-[#FFB800]"
              />
            </div>
            <button
              onClick={() => {
                setEditingCustomer({ name: "", phone: "", email: "", address: "" });
                setCustomerAvatarFile("");
              }}
              className="w-10 h-10 rounded-xl bg-[#FFB800] flex items-center justify-center text-white shrink-0"
            >
              <Plus size={20} />
            </button>
          </div>

          {editingCustomer && (
            <div className="bg-white rounded-2xl p-4 border border-[#FFB800] shadow-sm mb-3">
              <h3 className="text-sm font-bold text-[#2D2319] mb-3">{editingCustomer.id ? "Editar" : "Nuevo"} cliente</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Nombre"
                  value={editingCustomer.name}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, name: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                />
                <input
                  type="tel"
                  placeholder="Teléfono"
                  value={editingCustomer.phone}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, phone: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                />
                <input
                  type="email"
                  placeholder="Email (opcional)"
                  value={editingCustomer.email}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, email: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                />
                <input
                  type="text"
                  placeholder="Dirección (opcional)"
                  value={editingCustomer.address}
                  onChange={(e) => setEditingCustomer({ ...editingCustomer, address: e.target.value })}
                  className="w-full h-10 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0E6D6] text-sm text-[#2D2319] focus:outline-none focus:border-[#FFB800]"
                />
                <div>
                  <label className="text-xs font-semibold text-[#8B7E6A] mb-1 block">Foto de perfil</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, setCustomerAvatarFile)}
                    className="text-sm text-[#2D2319]"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (!editingCustomer.name || !editingCustomer.phone) return;
                      const avatar = customerAvatarFile || undefined;
                      if (editingCustomer.id) {
                        updateCustomer(editingCustomer.id, { ...editingCustomer, avatar });
                      } else {
                        addCustomer({ name: editingCustomer.name, phone: editingCustomer.phone, email: editingCustomer.email, address: editingCustomer.address });
                      }
                      setEditingCustomer(null);
                      setCustomerAvatarFile("");
                    }}
                    className="flex-1 h-10 rounded-xl bg-[#FFB800] text-white font-bold text-sm flex items-center justify-center gap-1"
                  >
                    <Save size={14} /> Guardar
                  </button>
                  <button
                    onClick={() => { setEditingCustomer(null); setCustomerAvatarFile(""); }}
                    className="flex-1 h-10 rounded-xl bg-[#F0E6D6] text-[#2D2319] font-bold text-sm flex items-center justify-center gap-1"
                  >
                    <X size={14} /> Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-2">
            {customers
              .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
              .map((customer) => (
                <div key={customer.id} className="bg-white rounded-2xl p-3 flex gap-3 border border-[#F0E6D6] shadow-sm">
                  <img
                    src={customer.avatar || `https://api.dicebear.com/7.x/notionists/svg?seed=${customer.name}`}
                    alt={customer.name}
                    className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#FFF0D6]"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[#2D2319] truncate">{customer.name}</h3>
                    <p className="text-xs text-[#8B7E6A]">{customer.phone}</p>
                    {customer.address && <p className="text-xs text-[#8B7E6A] truncate">{customer.address}</p>}
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button
                      onClick={() => { setEditingCustomer({ id: customer.id, name: customer.name, phone: customer.phone, email: customer.email || "", address: customer.address || "" }); setCustomerAvatarFile(""); }}
                      className="w-8 h-8 rounded-full bg-[#FFB800]/10 flex items-center justify-center text-[#FFB800]"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => removeCustomer(customer.id)}
                      className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Orders */}
      {tab === "orders" && (
        <div className="px-4 mt-4 space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl p-4 border border-[#F0E6D6] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {order.status === "pending" && <Clock size={14} className="text-[#FFB800]" />}
                  {order.status === "completed" && <CheckCircle size={14} className="text-[#7ED321]" />}
                  {order.status === "cancelled" && <XCircle size={14} className="text-red-500" />}
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    order.status === "completed" ? "bg-[#7ED321]/15 text-[#7ED321]" :
                    order.status === "cancelled" ? "bg-red-100 text-red-600" :
                    "bg-[#FFB800]/15 text-[#FFB800]"
                  }`}>
                    {order.status === "completed" ? "Completado" : order.status === "cancelled" ? "Cancelado" : "Pendiente"}
                  </span>
                </div>
                <span className="text-xs text-[#8B7E6A]">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-sm font-bold text-[#2D2319]">{order.customerName} — {order.customerPhone}</p>
              <p className="text-xs text-[#8B7E6A] mt-0.5">{order.address}</p>
              <div className="mt-2 space-y-1">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-[#2D2319]">{item.quantity}x {item.product.name}</span>
                    <span className="text-[#8B7E6A]">${item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F0E6D6]">
                <span className="text-sm font-bold text-[#2D2319]">Total</span>
                <span className="text-lg font-extrabold text-[#FF6B35]" style={{ fontFamily: "var(--font-heading)" }}>${order.total}</span>
              </div>
              {order.status === "pending" && (
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => completeOrder(order.id)}
                    className="flex-1 h-9 rounded-xl bg-[#7ED321] text-white font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <CheckCircle size={14} /> Completar
                  </button>
                  <button
                    onClick={() => cancelOrder(order.id)}
                    className="flex-1 h-9 rounded-xl bg-red-500 text-white font-bold text-xs flex items-center justify-center gap-1"
                  >
                    <XCircle size={14} /> Cancelar
                  </button>
                </div>
              )}
            </div>
          ))}
          {orders.length === 0 && <p className="text-sm text-[#8B7E6A] text-center py-8">Sin pedidos registrados</p>}
        </div>
      )}
    </div>
  );
}
