import { useState, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { categories } from "@/types/menu";
import type { Product } from "@/types/menu";
import { DollarSign, ShoppingCart, ArrowUpRight, ArrowDownRight, User, CheckCircle, XCircle, QrCode, Plus, Pencil, Trash2, X, Save, Search, Users, ChevronLeft, ImageIcon } from "lucide-react";

type VendorTab = "dashboard" | "products" | "customers";

export default function VendorScreen({ onOpenQr }: { onOpenQr: () => void }) {
  const { setRole, customers, addCustomer, updateCustomer, removeCustomer } = useAuth();
  const { orders, completeOrder, cancelOrder, products, addProduct, updateProduct, removeProduct } = useCart();
  const [activeTab, setActiveTab] = useState<VendorTab>("dashboard");
  const [productForm, setProductForm] = useState<Product | null>(null);
  const [customerForm, setCustomerForm] = useState<typeof customers[0] | null>(null);
  const [searchProduct, setSearchProduct] = useState("");
  const [searchCustomer, setSearchCustomer] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const customerFileRef = useRef<HTMLInputElement>(null);

  const pendingOrders = orders.filter((o) => o.status === "pending");
  const completedOrders = orders.filter((o) => o.status === "completed");
  const todayRevenue = completedOrders.filter((o) => o.date.startsWith("Hoy")).reduce((sum, o) => sum + o.total, 0);
  const weekRevenue = completedOrders.reduce((sum, o) => sum + o.total, 0);

  const filteredProducts = products.filter((p) => p.name.toLowerCase().includes(searchProduct.toLowerCase()) || p.description.toLowerCase().includes(searchProduct.toLowerCase()));
  const filteredCustomers = customers.filter((c) => c.name.toLowerCase().includes(searchCustomer.toLowerCase()) || c.phone.includes(searchCustomer));

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (file) { const url = URL.createObjectURL(file); setter(url); }
  };

  const saveProduct = () => {
    if (!productForm) return;
    if (products.find((p) => p.id === productForm.id)) updateProduct(productForm.id, productForm);
    else addProduct(productForm);
    setProductForm(null);
  };

  const saveCustomer = () => {
    if (!customerForm) return;
    if (customers.find((c) => c.id === customerForm.id)) updateCustomer(customerForm.id, customerForm);
    else addCustomer(customerForm);
    setCustomerForm(null);
  };

  const deleteProduct = (id: string) => { if (confirm("Eliminar producto?")) removeProduct(id); };
  const deleteCustomer = (id: string) => { if (confirm("Eliminar cliente?")) removeCustomer(id); };

  const newProduct = (): Product => ({ id: "prod-" + Date.now().toString().slice(-4), name: "", description: "", price: 0, image: "", category: "cerveza", stock: 0 });
  const newCustomer = () => ({ id: "c-" + Date.now().toString().slice(-4), name: "", phone: "", email: "", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=" + Date.now(), notes: "", ordersCount: 0 });

  if (productForm) {
    return (
      <div className="h-full flex flex-col bg-[#0B162C]">
        <div className="px-5 pt-5 pb-3 flex items-center gap-3">
          <button onClick={() => setProductForm(null)} className="w-9 h-9 bg-[#0F1D3A] rounded-xl flex items-center justify-center border border-[#00D4FF]/10"><ChevronLeft className="w-4 h-4 text-white" /></button>
          <h2 className="text-xl font-bold text-white">{productForm.name ? "Editar" : "Nuevo"} Producto</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar space-y-4">
          <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10">
            <label className="text-white text-sm font-semibold mb-2 block">Imagen</label>
            {productForm.image ? (
              <div className="relative"><img src={productForm.image} alt="Preview" className="w-full h-40 object-cover rounded-xl" /><button onClick={() => setProductForm({ ...productForm, image: "" })} className="absolute top-2 right-2 w-7 h-7 bg-[#0B162C] rounded-full flex items-center justify-center"><X className="w-3.5 h-3.5 text-red-500" /></button></div>
            ) : (
              <button onClick={() => fileInputRef.current?.click()} className="w-full h-40 bg-[#0B162C] rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#00D4FF]/20"><ImageIcon className="w-8 h-8 text-white/20" /><span className="text-white/40 text-xs">Toca para subir imagen</span></button>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setProductForm({ ...productForm, image: url }))} />
          </div>
          <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10 space-y-3">
            <div><label className="text-white text-sm font-semibold mb-1 block">Nombre</label><input value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="Nombre del producto" /></div>
            <div><label className="text-white text-sm font-semibold mb-1 block">Descripcion</label><textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full h-20 bg-[#0B162C] rounded-xl p-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 resize-none border border-[#00D4FF]/10" placeholder="Descripcion" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-white text-sm font-semibold mb-1 block">Precio</label><input type="number" value={productForm.price || ""} onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="0" /></div>
              <div><label className="text-white text-sm font-semibold mb-1 block">Stock</label><input type="number" value={productForm.stock || ""} onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="0" /></div>
            </div>
            <div><label className="text-white text-sm font-semibold mb-1 block">Categoria</label><select value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10">{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          </div>
          <button onClick={saveProduct} className="w-full h-12 bg-[#00D4FF] text-[#0B162C] font-bold rounded-xl text-sm shadow-lg shadow-[#00D4FF]/20 flex items-center justify-center gap-2"><Save className="w-4 h-4" /> Guardar Producto</button>
        </div>
      </div>
    );
  }

  if (customerForm) {
    return (
      <div className="h-full flex flex-col bg-[#0B162C]">
        <div className="px-5 pt-5 pb-3 flex items-center gap-3">
          <button onClick={() => setCustomerForm(null)} className="w-9 h-9 bg-[#0F1D3A] rounded-xl flex items-center justify-center border border-[#00D4FF]/10"><ChevronLeft className="w-4 h-4 text-white" /></button>
          <h2 className="text-xl font-bold text-white">{customerForm.name ? "Editar" : "Nuevo"} Cliente</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar space-y-4">
          <div className="flex flex-col items-center">
            <div className="relative">
              {customerForm.avatar ? <img src={customerForm.avatar} alt="Avatar" className="w-24 h-24 rounded-full object-cover ring-4 ring-[#00D4FF]/20" /> : <div className="w-24 h-24 rounded-full bg-[#0F1D3A] flex items-center justify-center ring-4 ring-[#00D4FF]/20"><Users className="w-10 h-10 text-white/20" /></div>}
              <button onClick={() => customerFileRef.current?.click()} className="absolute bottom-0 right-0 w-8 h-8 bg-[#00D4FF] rounded-full flex items-center justify-center shadow-md"><ImageIcon className="w-4 h-4 text-[#0B162C]" /></button>
              <input ref={customerFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, (url) => setCustomerForm({ ...customerForm, avatar: url }))} />
            </div>
          </div>
          <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10 space-y-3">
            <div><label className="text-white text-sm font-semibold mb-1 block">Nombre</label><input value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="Nombre completo" /></div>
            <div><label className="text-white text-sm font-semibold mb-1 block">Telefono</label><input value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="+1 809 555 0000" /></div>
            <div><label className="text-white text-sm font-semibold mb-1 block">Email</label><input value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} className="w-full h-10 bg-[#0B162C] rounded-xl px-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 border border-[#00D4FF]/10" placeholder="email@ejemplo.com" /></div>
            <div><label className="text-white text-sm font-semibold mb-1 block">Notas</label><textarea value={customerForm.notes} onChange={(e) => setCustomerForm({ ...customerForm, notes: e.target.value })} className="w-full h-20 bg-[#0B162C] rounded-xl p-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30 resize-none border border-[#00D4FF]/10" placeholder="Notas sobre el cliente..." /></div>
          </div>
          <button onClick={saveCustomer} className="w-full h-12 bg-[#00D4FF] text-[#0B162C] font-bold rounded-xl text-sm shadow-lg shadow-[#00D4FF]/20 flex items-center justify-center gap-2"><Save className="w-4 h-4" /> Guardar Cliente</button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0B162C]">
      <div className="px-5 pt-5 pb-2">
        <div className="flex items-center justify-between mb-3">
          <div><h2 className="text-white text-2xl font-bold">Panel Vendedor</h2><p className="text-white/40 text-xs mt-0.5">Gestion de tu tienda</p></div>
          <button onClick={() => setRole("client")} className="px-4 py-2 bg-[#00D4FF]/10 text-[#00D4FF] text-xs font-semibold rounded-full border border-[#00D4FF]/30 hover:bg-[#00D4FF]/20 transition-colors flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> Modo Cliente</button>
        </div>
        <div className="flex gap-2">
          {(["dashboard", "products", "customers"] as VendorTab[]).map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${activeTab === t ? "bg-[#00D4FF] text-[#0B162C]" : "bg-[#0F1D3A] text-white/50 border border-[#00D4FF]/10"}`}>{t === "dashboard" ? "Dashboard" : t === "products" ? "Productos" : "Clientes"}</button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-5 pb-6 no-scrollbar">
        {activeTab === "dashboard" && (
          <div className="space-y-5 pt-3">
            <button onClick={onOpenQr} className="w-full bg-[#0F1D3A] rounded-2xl p-4 flex items-center gap-3 border border-[#00D4FF]/10 hover:border-[#00D4FF]/30 transition-colors">
              <div className="w-10 h-10 bg-[#00D4FF]/10 rounded-xl flex items-center justify-center"><QrCode className="w-5 h-5 text-[#00D4FF]" /></div>
              <div className="text-left flex-1"><h4 className="text-white text-sm font-semibold">Compartir QR</h4><p className="text-white/40 text-xs">Muestra el QR para que clientes escaneen</p></div>
            </button>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10"><div className="flex items-center gap-2 mb-2"><div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center"><DollarSign className="w-4 h-4 text-[#00D4FF]" /></div><span className="text-white/40 text-xs">Hoy</span></div><span className="text-white text-xl font-bold">${todayRevenue}</span><div className="flex items-center gap-0.5 mt-1"><ArrowUpRight className="w-3 h-3 text-[#00D4FF]" /><span className="text-[#00D4FF] text-[10px] font-medium">+{completedOrders.length} ventas</span></div></div>
              <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10"><div className="flex items-center gap-2 mb-2"><div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center"><ShoppingCart className="w-4 h-4 text-orange-500" /></div><span className="text-white/40 text-xs">Pendientes</span></div><span className="text-white text-xl font-bold">{pendingOrders.length}</span><div className="flex items-center gap-0.5 mt-1"><ArrowDownRight className="w-3 h-3 text-orange-500" /><span className="text-orange-500 text-[10px] font-medium">Por entregar</span></div></div>
              <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10"><div className="flex items-center gap-2 mb-2"><div className="w-8 h-8 bg-[#00D4FF]/10 rounded-lg flex items-center justify-center"><DollarSign className="w-4 h-4 text-[#00D4FF]" /></div><span className="text-white/40 text-xs">Semana</span></div><span className="text-white text-xl font-bold">${weekRevenue}</span></div>
              <div className="bg-[#0F1D3A] rounded-2xl p-4 border border-[#00D4FF]/10"><div className="flex items-center gap-2 mb-2"><div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center"><Users className="w-4 h-4 text-blue-500" /></div><span className="text-white/40 text-xs">Clientes</span></div><span className="text-white text-xl font-bold">{customers.length}</span></div>
            </div>
            <div>
              <h3 className="text-white text-sm font-bold mb-2 flex items-center gap-2">Ordenes Pendientes {pendingOrders.length > 0 && <span className="text-[10px] bg-orange-500/10 text-orange-500 px-2 py-0.5 rounded-full">{pendingOrders.length}</span>}</h3>
              {pendingOrders.length === 0 ? (
                <div className="bg-[#0F1D3A] rounded-2xl p-6 text-center border border-[#00D4FF]/10"><CheckCircle className="w-8 h-8 text-[#00D4FF] mx-auto mb-2" /><p className="text-white/40 text-sm">Sin ordenes pendientes</p></div>
              ) : (
                <div className="space-y-2">
                  {pendingOrders.map((order) => (
                    <div key={order.id} className="bg-[#0F1D3A] rounded-2xl p-3 border border-[#00D4FF]/10">
                      <div className="flex items-center justify-between mb-1.5"><span className="text-white text-sm font-bold">{order.id}</span><span className="text-orange-500 text-[10px] font-semibold bg-orange-500/10 px-2 py-0.5 rounded-full">Pendiente</span></div>
                      <p className="text-white/40 text-[10px]">{order.date} · {order.items.length} productos · {order.paymentMethod === "cash" ? "Efectivo" : "Transferencia"}</p>
                      <div className="flex gap-1.5 mt-2">
                        <button onClick={() => cancelOrder(order.id)} className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center"><XCircle className="w-4 h-4 text-red-500" /></button>
                        <button onClick={() => completeOrder(order.id)} className="flex-1 h-8 bg-[#00D4FF] rounded-lg text-[#0B162C] text-xs font-semibold flex items-center justify-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Completar</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-3 pt-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" /><input value={searchProduct} onChange={(e) => setSearchProduct(e.target.value)} className="w-full h-10 bg-[#0F1D3A] rounded-xl pl-10 pr-3 text-sm text-white border border-[#00D4FF]/10 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30" placeholder="Buscar productos..." /></div>
              <button onClick={() => setProductForm(newProduct())} className="h-10 px-4 bg-[#00D4FF] text-[#0B162C] rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"><Plus className="w-4 h-4" /> Nuevo</button>
            </div>
            <div className="space-y-2">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-[#0F1D3A] rounded-2xl p-3 flex gap-3 border border-[#00D4FF]/10">
                  <img src={product.image} alt={product.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-semibold truncate">{product.name}</h4>
                    <p className="text-white/30 text-[10px]">{product.stock} uds · {categories.find((c) => c.id === product.category)?.name}</p>
                    <span className="text-[#00D4FF] font-bold text-sm">${product.price}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button onClick={() => setProductForm({ ...product })} className="w-7 h-7 bg-[#0B162C] rounded-lg flex items-center justify-center"><Pencil className="w-3 h-3 text-white/40" /></button>
                    <button onClick={() => deleteProduct(product.id)} className="w-7 h-7 bg-red-500/10 rounded-lg flex items-center justify-center"><Trash2 className="w-3 h-3 text-red-500" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "customers" && (
          <div className="space-y-3 pt-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" /><input value={searchCustomer} onChange={(e) => setSearchCustomer(e.target.value)} className="w-full h-10 bg-[#0F1D3A] rounded-xl pl-10 pr-3 text-sm text-white border border-[#00D4FF]/10 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]/30" placeholder="Buscar clientes..." /></div>
              <button onClick={() => setCustomerForm(newCustomer())} className="h-10 px-4 bg-[#00D4FF] text-[#0B162C] rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm"><Plus className="w-4 h-4" /> Nuevo</button>
            </div>
            <div className="space-y-2">
              {filteredCustomers.map((customer) => (
                <div key={customer.id} className="bg-[#0F1D3A] rounded-2xl p-3 flex gap-3 border border-[#00D4FF]/10">
                  <img src={customer.avatar} alt={customer.name} className="w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-[#00D4FF]/10" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-semibold">{customer.name}</h4>
                    <p className="text-white/30 text-[10px]">{customer.phone}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[#00D4FF] text-[10px] font-medium">{customer.ordersCount} ordenes</span>
                      {customer.notes && <span className="text-white/30 text-[9px] truncate flex-1">{customer.notes}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button onClick={() => setCustomerForm({ ...customer })} className="w-7 h-7 bg-[#0B162C] rounded-lg flex items-center justify-center"><Pencil className="w-3 h-3 text-white/40" /></button>
                    <button onClick={() => deleteCustomer(customer.id)} className="w-7 h-7 bg-red-500/10 rounded-lg flex items-center justify-center"><Trash2 className="w-3 h-3 text-red-500" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
