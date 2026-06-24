import { useEffect } from "react";
import { useRouter } from "next/router";
import { clearCart } from "../lib/cart";
import { useLanguage } from "../lib/i18n";

export default function Success() {
  const router = useRouter();
  const { t } = useLanguage();

  useEffect(() => {
    if (router.query.session_id) {
      clearCart();
    }
  }, [router.query.session_id]);

  return (
    <div className="max-w-xl mx-auto px-6 py-28 text-center">
      <h1 className="font-display text-2xl md:text-3xl uppercase tracking-tight text-gold mb-4">
        {t("success_title")}
      </h1>
      <p className="text-mute text-sm leading-relaxed">
        {t("success_text")}
      </p>
      <a
        href="/"
        className="inline-block mt-8 px-6 py-3 border border-line rounded-full text-xs uppercase tracking-widest2 hover:border-gold focus-ring"
      >
        {t("back_to_collection")}
      </a>
    </div>
  );
}
