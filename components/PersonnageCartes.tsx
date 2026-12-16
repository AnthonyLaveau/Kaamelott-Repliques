import type { PersonnageResume } from "@/lib/pagination";
import ListeCartes from "./ListeCartes";
import PersonnageCard from "./PersonnageCard";

export default function PersonnageCartes({ personnages, apercu = false, attenteCompteur = false, prioriserPremier = false }: {
  personnages: Array<Omit<PersonnageResume, "total"> & { total?: number }>;
  apercu?: boolean;
  attenteCompteur?: boolean;
  prioriserPremier?: boolean;
}) {
  const colonnes = apercu
    ? "md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-5rem)/6)]"
    : "md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-4rem)/5)]";

  return (
    <ListeCartes>
      {personnages.map(({ nom, total }, index) => (
        <li key={nom} data-position={index} tabIndex={-1} className={`min-w-0 grow-0 shrink-0 basis-[calc((100%-1rem)/2)] ${colonnes}`}>
          <PersonnageCard nom={nom} total={total} apercu={apercu} attenteCompteur={attenteCompteur} portraitPrioritaire={prioriserPremier && index === 0} />
        </li>
      ))}
    </ListeCartes>
  );
}
