import { Suspense } from "react";
import { connection } from "next/server";
import { livres } from "@/lib/livres";
import { getTotauxLivres } from "@/lib/repliques";
import LivreCard from "./LivreCard";
import LivreCardAccueil from "./LivreCardAccueil";
import ReessayerLivres from "./ReessayerLivres";

function CartesLivres({ totaux, episodes }: { totaux?: Record<number, number>; episodes?: Readonly<Record<number, number>> }) {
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

async function CartesAvecTotaux() {
  await connection();
  let totaux: Record<number, number>;

  try {
    totaux = await getTotauxLivres();
  } catch {
    return (
      <>
        <ReessayerLivres />
        <CartesLivres />
      </>
    );
  }

  return <CartesLivres totaux={totaux} />;
}

export default function LivreList({ episodes }: { episodes?: Readonly<Record<number, number>> }) {
  if (episodes) return <CartesLivres episodes={episodes} />;

  return (
    <Suspense fallback={
      <>
        <p className="mb-4 text-sm text-muted" role="status">Chargement des compteurs…</p>
        <CartesLivres />
      </>
    }>
      <CartesAvecTotaux />
    </Suspense>
  );
}

