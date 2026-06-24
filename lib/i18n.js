import { createContext, useContext, useEffect, useState } from "react";

export const LOCALES = ["fr", "en", "nl"];

export const dict = {
  fr: {
    nav_training: "Training",
    nav_hoodies: "Hoodies",
    nav_about: "À propos",
    nav_contact: "Contact",
    nav_cart: "Panier",
    hero_eyebrow: "Bruxelles — Collection permanente",
    hero_tagline:
      "Training et hoodies zippés, taillés pour durer plus longtemps qu'une saison.",
    hero_cta: "Voir la collection",
    marquee: "TRAINING • HOODIES ZIP • BRUXELLES • ETHNO STUDIOS • ",
    collection_title: "Collection",
    pieces: "pièces",
    back: "Retour",
    size_label: "Taille",
    low_stock: "Plus que {n} en stock",
    add_to_cart: "Ajouter au panier",
    added: "Ajouté ✓",
    out_of_stock: "Épuisé",
    cart_title: "Panier",
    cart_empty: "Ton panier est vide.",
    see_collection: "Voir la collection",
    total: "Total",
    pay_now: "Payer maintenant",
    redirecting: "Redirection vers le paiement…",
    success_title: "Commande confirmée",
    success_text:
      "Merci pour ta commande chez Ethno Studios. Un email de confirmation arrive de la part de Stripe. Ta pièce part bientôt en préparation.",
    back_to_collection: "Retour à la collection",
    footer_tag: "Ethno Studios — Bruxelles",
    about_title: "Notre histoire",
    about_p1:
      "Ethno Studios est né à Bruxelles, d'une envie simple : faire des pièces qui tiennent debout, autant dans la matière que dans le style.",
    about_p2:
      "Chaque training et chaque hoodie zippé est pensé comme une base solide — des coupes nettes, des tissus denses, des détails qui ne lâchent pas après trois lavages.",
    about_p3:
      "La marque puise dans une identité africaine et bruxelloise à la fois : des teintes terre, ocre et ébène, et un soin du détail qui vient de loin.",
    contact_title: "Contact",
    contact_text:
      "Une question sur une commande, une taille, une collaboration ? Écris-nous.",
    contact_email: "Email",
    contact_socials: "Réseaux",
    contact_form_name: "Nom",
    contact_form_email: "Email",
    contact_form_message: "Message",
    contact_form_send: "Envoyer"
  },
  en: {
    nav_training: "Training",
    nav_hoodies: "Hoodies",
    nav_about: "About",
    nav_contact: "Contact",
    nav_cart: "Cart",
    hero_eyebrow: "Brussels — Permanent collection",
    hero_tagline:
      "Training pants and zip hoodies, built to outlast a season.",
    hero_cta: "Shop the collection",
    marquee: "TRAINING • ZIP HOODIES • BRUSSELS • ETHNO STUDIOS • ",
    collection_title: "Collection",
    pieces: "pieces",
    back: "Back",
    size_label: "Size",
    low_stock: "Only {n} left in stock",
    add_to_cart: "Add to cart",
    added: "Added ✓",
    out_of_stock: "Sold out",
    cart_title: "Cart",
    cart_empty: "Your cart is empty.",
    see_collection: "Shop the collection",
    total: "Total",
    pay_now: "Pay now",
    redirecting: "Redirecting to payment…",
    success_title: "Order confirmed",
    success_text:
      "Thanks for your order from Ethno Studios. A confirmation email is on its way from Stripe. Your piece will ship soon.",
    back_to_collection: "Back to the collection",
    footer_tag: "Ethno Studios — Brussels",
    about_title: "Our story",
    about_p1:
      "Ethno Studios was born in Brussels, from one simple drive: making pieces that hold up — in fabric and in style.",
    about_p2:
      "Every training pant and zip hoodie is built as a solid base — clean cuts, dense fabrics, details that survive more than three washes.",
    about_p3:
      "The brand draws from both an African and a Brussels identity: earth, ochre and ebony tones, with a level of care that comes from far.",
    contact_title: "Contact",
    contact_text:
      "A question about an order, a size, a collab? Reach out.",
    contact_email: "Email",
    contact_socials: "Socials",
    contact_form_name: "Name",
    contact_form_email: "Email",
    contact_form_message: "Message",
    contact_form_send: "Send"
  },
  nl: {
    nav_training: "Training",
    nav_hoodies: "Hoodies",
    nav_about: "Over ons",
    nav_contact: "Contact",
    nav_cart: "Winkelmandje",
    hero_eyebrow: "Brussel — Vaste collectie",
    hero_tagline:
      "Trainingsbroeken en hoodies met rits, gemaakt om langer dan één seizoen mee te gaan.",
    hero_cta: "Bekijk de collectie",
    marquee: "TRAINING • HOODIES MET RITS • BRUSSEL • ETHNO STUDIOS • ",
    collection_title: "Collectie",
    pieces: "stuks",
    back: "Terug",
    size_label: "Maat",
    low_stock: "Nog maar {n} op voorraad",
    add_to_cart: "In winkelmandje",
    added: "Toegevoegd ✓",
    out_of_stock: "Uitverkocht",
    cart_title: "Winkelmandje",
    cart_empty: "Je winkelmandje is leeg.",
    see_collection: "Bekijk de collectie",
    total: "Totaal",
    pay_now: "Nu betalen",
    redirecting: "Doorverwijzen naar betaling…",
    success_title: "Bestelling bevestigd",
    success_text:
      "Bedankt voor je bestelling bij Ethno Studios. Je krijgt een bevestigingsmail van Stripe. Je stuk wordt binnenkort verzonden.",
    back_to_collection: "Terug naar de collectie",
    footer_tag: "Ethno Studios — Brussel",
    about_title: "Ons verhaal",
    about_p1:
      "Ethno Studios is ontstaan in Brussel, vanuit één simpel idee: kledij maken die overeind blijft — in stof en in stijl.",
    about_p2:
      "Elke trainingsbroek en hoodie met rits is een stevige basis — strakke snit, dichte stoffen, details die meer dan drie wasbeurten overleven.",
    about_p3:
      "Het merk put zowel uit een Afrikaanse als een Brusselse identiteit: aardetinten, ocher en ebbenhout, met een aandacht voor detail die van ver komt.",
    contact_title: "Contact",
    contact_text:
      "Een vraag over een bestelling, een maat, een samenwerking? Schrijf ons.",
    contact_email: "Email",
    contact_socials: "Sociale media",
    contact_form_name: "Naam",
    contact_form_email: "Email",
    contact_form_message: "Bericht",
    contact_form_send: "Versturen"
  }
};

const LanguageContext = createContext({
  locale: "fr",
  setLocale: () => {},
  t: (key) => key
});

export function LanguageProvider({ children }) {
  const [locale, setLocaleState] = useState("fr");

  useEffect(() => {
    const stored = localStorage.getItem("ethno_locale");
    if (stored && LOCALES.includes(stored)) {
      setLocaleState(stored);
    }
  }, []);

  function setLocale(next) {
    if (!LOCALES.includes(next)) return;
    setLocaleState(next);
    localStorage.setItem("ethno_locale", next);
  }

  function t(key, vars) {
    let str = (dict[locale] && dict[locale][key]) || dict.fr[key] || key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, v);
      });
    }
    return str;
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
