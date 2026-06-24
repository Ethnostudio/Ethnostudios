import "../styles/globals.css";
import Header from "../components/Header";
import { LanguageProvider, useLanguage } from "../lib/i18n";

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-line py-10 text-center text-xs uppercase tracking-widest2 text-mute">
      {t("footer_tag")}
    </footer>
  );
}

export default function App({ Component, pageProps }) {
  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col font-body">
        <Header />
        <main className="flex-1">
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
