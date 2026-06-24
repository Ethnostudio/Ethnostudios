import Link from "next/link";
import Image from "next/image";
import { readProducts } from "../lib/products";
import { useLanguage } from "../lib/i18n";
import Marquee from "../components/Marquee";

export async function getServerSideProps() {
  const products = readProducts().filter((p) => p.active);
  return { props: { products } };
}

export default function Home({ products }) {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero asymétrique */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-20 md:pb-16 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
        <div>
          <p className="text-[11px] uppercase tracking-widest2 text-gold mb-5">
            {t("hero_eyebrow")}
          </p>
          <Image
            src="/logo.png"
            alt="Ethno Studios"
            width={2551}
            height={2551}
            priority
            className="w-full max-w-md h-auto -ml-1"
          />
          <p className="mt-6 max-w-sm text-mute text-sm md:text-base leading-relaxed">
            {t("hero_tagline")}
          </p>
          <a
            href="#collection"
            className="inline-block mt-8 px-7 py-3 bg-bone text-ink font-display text-xs uppercase tracking-widest2 rounded-full hover:bg-gold transition-colors focus-ring"
          >
            {t("hero_cta")}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="placeholder-art aspect-[3/4] rounded-xl2 border border-line" data-label="Training" />
          <div className="placeholder-art aspect-[3/4] rounded-xl2 border border-line mt-8" data-label="Hoodie" />
        </div>
      </section>

      <Marquee />

      {/* Catalogue */}
      <section id="collection" className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-baseline justify-between mb-10 border-b border-line pb-4">
          <h2 className="font-display uppercase tracking-widest2 text-sm text-mute">
            {t("collection_title")}
          </h2>
          <span className="text-xs text-mute">{products.length} {t("pieces")}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              className="group focus-ring block"
            >
              <div
                className="placeholder-art aspect-[4/5] mb-4 rounded-xl2 overflow-hidden border border-line group-hover:border-gold/60 transition-colors"
                data-label={p.category}
              />
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-[13px] uppercase tracking-wide">
                  {p.name}
                </h3>
                <span className="text-sm text-gold">{p.price}€</span>
              </div>
              <p className="text-xs text-mute mt-1">{p.colors.join(", ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
