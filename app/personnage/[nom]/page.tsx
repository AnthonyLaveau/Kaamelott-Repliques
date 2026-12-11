import { nomPersonnage } from "@/lib/parametresFiche";
import type { Metadata } from "next";
import { Suspense } from "react";
import PersonnageFiche from "@/components/PersonnageFiche";

type Props = PageProps<"/personnage/[nom]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const nom = await nomPersonnage(params);
  return {
    title: `${nom} | Kaamelott Répliques`,
    description: `Retrouvez les répliques de ${nom} dans Kaamelott, classées par livre.`,
  };
}

export default function PersonnagePage(props: Props) {
  return (
    <Suspense>
      <PersonnageFiche {...props} />
    </Suspense>
  );
}
