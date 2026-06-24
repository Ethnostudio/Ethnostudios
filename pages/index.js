import Link from "next/link";
import Image from "next/image";
import { readProducts } from "../lib/products";

export async function getServerSideProps() {
  const products = readProducts().filter((p) => p.active);
  return { props: { products } };
}

export default function Home({ products }) {
  return (
    <div>
      {/* Hero — signature : logo en grand, filet traversant */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="relative w-full max-w-2xl">
          <Image
            src="/logo.png"
            alt="Ethno Studios"
            width={2551}
            height={2551}
            priority
            className="w-full h-auto"
          />
          <div className="absolute left-0 right-0 top-1/2 h-px bg-gold/70 -z-10" />
        </div>
        <p className="mt-8 max-w-md text-bone2 text-sm md:text-base leading-relaxed">
          Training et hoodies zippés, pensés à Bruxelles. Coupes nettes, matières
          denses, détails qui durent plus longtemps qu'une saison.
        </p>
      </section>

      {/* Catalogue */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="flex items-baseline justify-between mb-8 border-b border-line pb-4">
          <h2 className="font-display uppercase tracking-widest2 text-sm text-bone2">
            Collection
          </h2>
          <span className="text-xs text-bone2">{products.length} pièces</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.slug}`}
              className="group focus-ring block"
            >
              <div
                className="placeholder-art aspect-[4/5] mb-4 rounded-sm overflow-hidden border border-line group-hover:border-gold/60 transition-colors"
                data-label={p.category}
              />
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-sm uppercase tracking-wide">
                  {p.name}
                </h3>
                <span className="text-sm text-gold">{p.price}€</span>
              </div>
              <p className="text-xs text-bone2 mt-1">{p.colors.join(", ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
