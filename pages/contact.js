import { useState } from "react";
import { useLanguage } from "../lib/i18n";

export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message de ${form.name} — Ethno Studios`);
    const body = encodeURIComponent(`${form.message}\n\n${form.email}`);
    window.location.href = `mailto:contact@ethnostudios.be?subject=${subject}&body=${body}`;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-[0.9fr_1.1fr] gap-12">
      <div>
        <p className="text-[11px] uppercase tracking-widest2 text-gold mb-5">
          Ethno Studios
        </p>
        <h1 className="font-display text-3xl md:text-4xl uppercase tracking-tight leading-[0.95] mb-6">
          {t("contact_title")}
        </h1>
        <p className="text-mute text-sm leading-relaxed mb-8">
          {t("contact_text")}
        </p>

        <div className="space-y-4 text-sm">
          <div>
            <p className="text-xs uppercase tracking-widest2 text-mute mb-1">
              {t("contact_email")}
            </p>
            <a href="mailto:contact@ethnostudios.be" className="text-bone hover:text-gold transition-colors focus-ring">
              contact@ethnostudios.be
            </a>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest2 text-mute mb-1">
              {t("contact_socials")}
            </p>
            <a
              href="https://instagram.com/ethnostudios"
              target="_blank"
              rel="noreferrer"
              className="text-bone hover:text-gold transition-colors focus-ring"
            >
              @ethnostudios
            </a>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs uppercase tracking-widest2 text-mute">
            {t("contact_form_name")}
          </label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-surface border border-line rounded-xl2 px-4 py-3 text-sm mt-1 focus-ring"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest2 text-mute">
            {t("contact_form_email")}
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-surface border border-line rounded-xl2 px-4 py-3 text-sm mt-1 focus-ring"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-widest2 text-mute">
            {t("contact_form_message")}
          </label>
          <textarea
            required
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-surface border border-line rounded-xl2 px-4 py-3 text-sm mt-1 focus-ring"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3 bg-bone text-ink font-display text-xs uppercase tracking-widest2 rounded-full hover:bg-gold transition-colors focus-ring"
        >
          {t("contact_form_send")}
        </button>
      </form>
    </div>
  );
}
