import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaamelott Répliques",
  description:
    "Les répliques cultes de Kaamelott, classées par personnage et par épisode.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a className="skip-link" href="#contenu">
          Aller au contenu
        </a>
        <header
          id="haut-de-page"
          tabIndex={-1}
          className="border-b border-secondary"
        >
          <Navbar />
        </header>
        <main id="contenu" tabIndex={-1} className="site-width flex-1 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
