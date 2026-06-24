import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getCart } from "../lib/cart";

export default function Header() {
  const [count, setCount] = useState(0);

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
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="focus-ring flex items-center">
          <Image src="/logo.png" alt="Ethno Studios" width={150} height={40} priority className="h-8 w-auto" />
        </Link>
        <nav className="flex items-center gap-7 text-sm uppercase tracking-widest2 text-bone2">
          <Link href="/?cat=Training" className="hover:text-bone transition-colors focus-ring">Training</Link>
          <Link href="/?cat=Hoodie" className="hover:text-bone transition-colors focus-ring">Hoodies</Link>
          <Link href="/cart" className="hover:text-bone transition-colors focus-ring flex items-center gap-2">
            Panier
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gold text-ink text-[11px] font-semibold">
              {count}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
