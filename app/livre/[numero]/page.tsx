import { lireNumero } from "@/lib/parametresFiche";
import type { Metadata } from "next";
import { Suspense } from "react";
import LivreFiche from "@/components/LivreFiche";

type Props = PageProps<"/livre/[numero]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const livre = await lireNumero(params);
  if (!livre) return { title: "Livre introuvable | Kaamelott Répliques" };

  return {
    title: `${livre.titre} | Kaamelott Répliques`,
    description: `Retrouvez les répliques du ${livre.titre} de Kaamelott, regroupées par personnage.`,
  };
}

export default function LivrePage(props: Props) {
  return (
    <Suspense>
      <LivreFiche {...props} />
    </Suspense>
  );
}
