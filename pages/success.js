import { useEffect } from "react";
import { useRouter } from "next/router";
import { clearCart } from "../lib/cart";

export default function Success() {
  const router = useRouter();

  useEffect(() => {
    if (router.query.session_id) {
      clearCart();
    }
  }, [router.query.session_id]);

  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center">
      <h1 className="font-display text-3xl uppercase tracking-tight text-gold mb-4">
        Commande confirmée
      </h1>
      <p className="text-bone2 text-sm leading-relaxed">
        Merci pour ta commande chez Ethno Studios. Un email de confirmation
        arrive de la part de Stripe. Ta pièce part bientôt en préparation.
      </p>
      <a
        href="/"
        className="inline-block mt-8 px-6 py-3 border border-line rounded-sm text-sm uppercase tracking-widest2 hover:border-gold focus-ring"
      >
        Retour à la collection
      </a>
    </div>
  );
}
