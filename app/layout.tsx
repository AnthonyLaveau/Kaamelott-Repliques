import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaamelott Répliques",
  description:
    "Les répliques cultes de Kaamelott, classées par personnage et par épisode.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body className="flex min-h-dvh flex-col">
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <header className="border-b border-secondary">
          <Navbar />
        </header>
        <main id="contenu" tabIndex={-1} className="site-width flex-1 py-6">
          {children}
        </main>
        <footer className="border-t border-secondary bg-panel text-sm text-muted">
          <div className="site-width flex flex-col items-center gap-2 py-6 text-center md:flex-row md:justify-between md:text-left">
            <p>© Kaamelott Réplique - Archive de la Table Ronde</p>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              <span>Mentions légales</span>
              <span>Confidentialité</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
