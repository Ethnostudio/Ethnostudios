import { useLanguage } from "../lib/i18n";

export default function Marquee() {
  const { t } = useLanguage();
  const text = t("marquee");

  return (
    <div className="overflow-hidden border-y border-line bg-surface py-3">
      <div className="flex whitespace-nowrap marquee-track">
        <span className="font-display text-xs uppercase tracking-widest2 text-mute px-4">
          {text.repeat(4)}
        </span>
        <span className="font-display text-xs uppercase tracking-widest2 text-mute px-4">
          {text.repeat(4)}
        </span>
      </div>
    </div>
  );
}
