import { useLanguage } from "../lib/i18n";

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24">
      <p className="text-[11px] uppercase tracking-widest2 text-gold mb-5">
        Ethno Studios
      </p>
      <h1 className="font-display text-3xl md:text-5xl uppercase tracking-tight leading-[0.95] mb-10">
        {t("about_title")}
      </h1>

      <div className="space-y-6 text-mute text-sm md:text-base leading-relaxed max-w-2xl">
        <p>{t("about_p1")}</p>
        <p>{t("about_p2")}</p>
        <p>{t("about_p3")}</p>
      </div>

      <div className="mt-14 grid grid-cols-3 gap-3 max-w-xl">
        <div className="placeholder-art aspect-square rounded-xl2 border border-line" data-label="01" />
        <div className="placeholder-art aspect-square rounded-xl2 border border-line" data-label="02" />
        <div className="placeholder-art aspect-square rounded-xl2 border border-line" data-label="03" />
      </div>
    </div>
  );
}
