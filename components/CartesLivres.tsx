import { livres } from "@/lib/livres";
import LivreCard from "./LivreCard";
import LivreCardAccueil from "./LivreCardAccueil";

export default function CartesLivres({ totaux, episodes }: { totaux?: Record<number, number>; episodes?: Readonly<Record<number, number>> }) {
  return (
    <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
      {livres.map((livre) => (
        <li
          key={livre.numero}
          className="min-w-0 flex-[0_0_calc((100%-1rem)/2)] md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-7.5rem)/6)]"
        >
          {episodes ? (
            <LivreCardAccueil livre={livre} episodes={episodes[livre.numero]} />
          ) : (
            <LivreCard livre={livre} total={totaux?.[livre.numero]} />
          )}
        </li>
      ))}
    </ul>
  );
}
