import { extraitsAccueil } from "@/lib/accueil";
import AccueilExtrait from "./AccueilExtrait";

export default function AccueilExtraits() {
  return (
    <section aria-labelledby="titre-extraits" className="border-b border-secondary py-8 lg:py-12">
      <header className="mb-6 space-y-1 lg:mb-8">
        <p className="text-xs font-semibold tracking-widest text-[#775A19] uppercase">Sélection du Codex</p>
        <h2 id="titre-extraits" className="text-[1.625rem] md:text-4xl">Extraits de la Semaine</h2>
      </header>
      <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
        {extraitsAccueil.map((replique, index) => (
          <li
            key={`${replique.personnage}-${replique.episode}-${replique.texte}`}
            className={`min-w-0 basis-full lg:basis-[calc((100%-3rem)/3)] ${index >= 2 ? "hidden md:list-item" : ""}`}
          >
            <AccueilExtrait replique={replique} />
          </li>
        ))}
      </ul>
    </section>
  );
}

