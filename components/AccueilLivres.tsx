import { episodesParLivre } from "@/lib/accueil";
import LivreList from "./LivreList";

export default function AccueilLivres() {
  return (
    <section id="livres" aria-labelledby="six-livres" className="py-8 lg:py-12">
      <header className="mb-6 space-y-1 lg:mb-8">
        <p className="text-xs font-semibold tracking-widest text-[#775A19] uppercase">Par Livre</p>
        <h2 id="six-livres" className="text-[1.625rem] md:text-4xl">Les Six Livres</h2>
        <p className="hidden text-muted md:block">Parcourez les répliques saison par saison.</p>
      </header>
      <LivreList episodes={episodesParLivre} />
    </section>
  );
}

