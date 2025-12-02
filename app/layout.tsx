import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Clean Earth | Compost & produits durables",
  description:
    "Clean Earth - Vente de compost et produits durables pour jardin, potager et plantes d’intérieur.",
};

const currentYear = new Date().getFullYear();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 text-gray-800 flex flex-col">
        {/* NAVBAR */}
        <header className="bg-white/90 backdrop-blur shadow-sm border-b border-green-100">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            {/* Logo / Brand */}
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-green-700 flex items-center justify-center text-white text-xs font-bold">
                CE
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-extrabold text-green-800">
                  Clean Earth
                </span>
                <span className="text-[11px] uppercase tracking-wide text-green-500">
                  Compost &amp; Soil Care
                </span>
              </div>
            </Link>

            {/* Menu */}
            <ul className="flex gap-5 text-sm font-medium">
              <li>
                <Link href="/" className="hover:text-green-600">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-green-600">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/simulateur" className="hover:text-green-600">
                  Simulateur
                </Link>
              </li>
              <li>
                <Link href="/suivi" className="hover:text-green-600">
                  Suivi
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-600">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* CONTENU */}
        <main className="flex-1">
          <div className="max-w-6xl mx-auto px-4 py-8">{children}</div>
        </main>

        {/* FOOTER */}
        <footer className="bg-white/90 border-t border-green-100 mt-8">
          <div className="max-w-6xl mx-auto px-4 py-4 text-xs text-gray-500 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <span>
              © {currentYear} Clean Earth – Tous droits réservés.
            </span>
            <span>
              Projet universitaire • Compostage, durabilité &amp; sensibilisation
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
