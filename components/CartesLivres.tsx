import { livres } from "@/lib/livres";
import LivreCard from "./LivreCard";

export default function CartesLivres({ totaux, episodes }: { totaux?: Record<number, number>; episodes?: Readonly<Record<number, number>> }) {
  const compteurs = episodes ?? totaux;
  const unite = episodes ? "épisode" : "réplique";

  return (
    <ul role="list" className="flex flex-wrap gap-4 lg:gap-6">
      {livres.map((livre) => (
        <li
          key={livre.numero}
          className="min-w-0 flex-[0_0_calc((100%-1rem)/2)] md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-7.5rem)/6)]"
        >
          <LivreCard livre={livre} total={compteurs?.[livre.numero]} unite={unite} />
        </li>
      ))}
    </ul>
  );
}
