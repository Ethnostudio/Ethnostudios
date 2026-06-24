import { getStripe } from "../../lib/stripe";
import { readProducts } from "../../lib/products";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { items } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Panier vide" });
  }

  try {
    const products = readProducts();

    // On revérifie les prix et le stock côté serveur — jamais confiance au client
    const line_items = items.map((item) => {
      const product = products.find((p) => p.slug === item.slug);
      if (!product) throw new Error(`Produit introuvable: ${item.slug}`);
      const sizeEntry = product.sizes.find((s) => s.size === item.size);
      if (!sizeEntry || sizeEntry.stock < item.qty) {
        throw new Error(`Stock insuffisant pour ${product.name} (taille ${item.size})`);
      }
      return {
        price_data: {
          currency: product.currency.toLowerCase(),
          product_data: {
            name: `${product.name} — Taille ${item.size}`
          },
          unit_amount: Math.round(product.price * 100)
        },
        quantity: item.qty
      };
    });

    const stripe = getStripe();
    const origin = req.headers.origin || `https://${req.headers.host}`;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      shipping_address_collection: { allowed_countries: ["BE", "FR", "NL", "LU", "DE"] },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
      metadata: {
        items: JSON.stringify(items.map((i) => ({ slug: i.slug, size: i.size, qty: i.qty })))
      }
    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
