import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QrCode, Share2, Copy, Check } from "lucide-react";

export function QRModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.origin : "https://sipshop.app";

  const handleCopy = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white border-0 rounded-2xl max-w-sm mx-auto">
        <DialogHeader>
          <DialogTitle className="text-center font-extrabold text-xl" style={{ fontFamily: "var(--font-heading)", color: "#2D2319" }}>
            Compartir SipShop
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-2">
          <div className="w-48 h-48 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #FFB800 0%, #7ED321 100%)" }}>
            <div className="bg-white p-3 rounded-xl">
              <QrCode size={140} color="#2D2319" />
            </div>
          </div>
          <p className="text-sm text-center text-[#8B7E6A] font-medium">Escanea o comparte este enlace</p>
          <div className="flex items-center gap-2 w-full bg-[#FFF0D6] rounded-xl px-3 py-2">
            <span className="text-xs text-[#2D2319] truncate flex-1 font-medium">{url}</span>
            <Button size="sm" variant="ghost" className="h-8 px-2 text-[#FFB800] hover:text-[#FFB800] hover:bg-[#FFE4B3]" onClick={handleCopy}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </Button>
          </div>
          <Button
            className="w-full rounded-xl h-12 font-bold text-white border-0"
            style={{ background: "linear-gradient(135deg, #FFB800 0%, #FF6B35 100%)", fontFamily: "var(--font-heading)" }}
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: "SipShop", text: "Mira el catálogo de bebidas de SipShop!", url });
              } else {
                handleCopy();
              }
            }}
          >
            <Share2 size={18} className="mr-2" />
            Compartir menú
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
