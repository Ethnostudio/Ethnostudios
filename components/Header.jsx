import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getCart } from "../lib/cart";
import { useLanguage, LOCALES } from "../lib/i18n";

export default function Header() {
  const [count, setCount] = useState(0);
  const { locale, setLocale, t } = useLanguage();

  useEffect(() => {
    const update = () => {
      const cart = getCart();
      setCount(cart.reduce((sum, item) => sum + item.qty, 0));
    };
    update();
    window.addEventListener("cart-updated", update);
    return () => window.removeEventListener("cart-updated", update);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="focus-ring flex items-center shrink-0">
          <Image src="/logo.png" alt="Ethno Studios" width={150} height={40} priority className="h-7 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[13px] uppercase tracking-widest2 text-mute">
          <Link href="/?cat=Training" className="hover:text-bone transition-colors focus-ring">
            {t("nav_training")}
          </Link>
          <Link href="/?cat=Hoodie" className="hover:text-bone transition-colors focus-ring">
            {t("nav_hoodies")}
          </Link>
          <Link href="/about" className="hover:text-bone transition-colors focus-ring">
            {t("nav_about")}
          </Link>
          <Link href="/contact" className="hover:text-bone transition-colors focus-ring">
            {t("nav_contact")}
          </Link>
        </nav>

        <div className="flex items-center gap-5 shrink-0">
          <div className="flex items-center gap-1 text-[11px] font-display uppercase tracking-wide">
            {LOCALES.map((l) => (
              <button
                key={l}
                onClick={() => setLocale(l)}
                className={`px-2 py-1 rounded-md focus-ring transition-colors ${
                  locale === l ? "text-gold" : "text-mute hover:text-bone"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <Link href="/cart" className="flex items-center gap-2 text-[13px] uppercase tracking-widest2 text-mute hover:text-bone transition-colors focus-ring">
            {t("nav_cart")}
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold text-ink text-[11px] font-semibold">
              {count}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
