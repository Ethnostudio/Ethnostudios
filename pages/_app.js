import "../styles/globals.css";
import Header from "../components/Header";

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <Header />
      <main className="flex-1">
        <Component {...pageProps} />
      </main>
      <footer className="border-t border-line py-10 text-center text-xs uppercase tracking-widest2 text-bone2">
        Ethno Studios — Bruxelles
      </footer>
    </div>
  );
}
