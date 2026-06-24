import { useState } from "react";
import { useRouter } from "next/router";
import { readProducts } from "../../lib/products";
import { addToCart } from "../../lib/cart";
import { useLanguage } from "../../lib/i18n";

export async function getServerSideProps({ params }) {
  const products = readProducts();
  const product = products.find((p) => p.slug === params.slug && p.active);
  if (!product) return { notFound: true };
  return { props: { product } };
}

export default function ProductPage({ product }) {
  const router = useRouter();
  const { t } = useLanguage();
  const [size, setSize] = useState(null);
  const [added, setAdded] = useState(false);

  const sizeEntry = product.sizes.find((s) => s.size === size);
  const outOfStock = sizeEntry && sizeEntry.stock <= 0;

  function handleAdd() {
    if (!size) return;
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      size,
      qty: 1
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12">
      <div
        className="placeholder-art aspect-[4/5] rounded-xl2 border border-line"
        data-label={product.category}
      />

      <div>
        <button
          onClick={() => router.push("/")}
          className="text-xs uppercase tracking-widest2 text-mute hover:text-gold mb-6 focus-ring"
        >
          ← {t("back")}
        </button>
        <h1 className="font-display text-2xl md:text-3xl uppercase tracking-tight">
          {product.name}
        </h1>
        <p className="text-gold text-lg mt-2">{product.price}€</p>
        <p className="text-mute text-sm leading-relaxed mt-5">
          {product.description}
        </p>

        <div className="mt-8">
          <p className="text-xs uppercase tracking-widest2 text-mute mb-3">
            {t("size_label")}
          </p>
          <div className="flex gap-2">
            {product.sizes.map((s) => (
              <button
                key={s.size}
                disabled={s.stock <= 0}
                onClick={() => setSize(s.size)}
                className={`w-12 h-12 text-sm border rounded-xl2 transition-colors focus-ring
                  ${size === s.size ? "border-gold text-gold" : "border-line text-mute"}
                  ${s.stock <= 0 ? "opacity-30 cursor-not-allowed line-through" : "hover:border-gold/70"}
                `}
              >
                {s.size}
              </button>
            ))}
          </div>
          {sizeEntry && sizeEntry.stock > 0 && sizeEntry.stock <= 3 && (
            <p className="text-xs text-gold mt-2">
              {t("low_stock", { n: sizeEntry.stock })}
            </p>
          )}
        </div>

        <button
          onClick={handleAdd}
          disabled={!size || outOfStock}
          className="mt-8 w-full md:w-auto px-8 py-3 bg-bone text-ink font-display text-xs uppercase tracking-widest2 rounded-full hover:bg-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed focus-ring"
        >
          {outOfStock ? t("out_of_stock") : added ? t("added") : t("add_to_cart")}
        </button>
      </div>
    </div>
  );
}
