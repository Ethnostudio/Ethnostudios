import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getCart, updateQty } from "../lib/cart";
import { useLanguage } from "../lib/i18n";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    setCart(getCart());
    const update = () => setCart(getCart());
    window.addEventListener("cart-updated", update);
    return () => window.removeEventListener("cart-updated", update);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur de paiement");
      window.location.href = data.url;
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <p className="text-mute">{t("cart_empty")}</p>
        <button
          onClick={() => router.push("/")}
          className="mt-6 px-6 py-3 border border-line rounded-full text-xs uppercase tracking-widest2 hover:border-gold focus-ring"
        >
          {t("see_collection")}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-display text-xl uppercase tracking-tight mb-8">
        {t("cart_title")}
      </h1>

      <div className="divide-y divide-line">
        {cart.map((item) => (
          <div key={`${item.slug}-${item.size}`} className="py-5 flex items-center justify-between">
            <div>
              <p className="font-display text-[13px] uppercase">{item.name}</p>
              <p className="text-xs text-mute mt-1">{t("size_label")} {item.size}</p>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min="0"
                value={item.qty}
                onChange={(e) => updateQty(item.slug, item.size, parseInt(e.target.value) || 0)}
                className="w-14 bg-surface border border-line rounded-xl2 text-center py-1 text-sm focus-ring"
              />
              <span className="text-gold text-sm w-16 text-right">
                {item.price * item.qty}€
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between mt-8 pt-5 border-t border-line">
        <span className="text-sm uppercase tracking-widest2 text-mute">{t("total")}</span>
        <span className="font-display text-xl text-gold">{total}€</span>
      </div>

      {error && <p className="text-red-400 text-sm mt-4">{error}</p>}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-8 w-full py-4 bg-bone text-ink font-display text-xs uppercase tracking-widest2 rounded-full hover:bg-gold transition-colors disabled:opacity-50 focus-ring"
      >
        {loading ? t("redirecting") : t("pay_now")}
      </button>
    </div>
  );
}
