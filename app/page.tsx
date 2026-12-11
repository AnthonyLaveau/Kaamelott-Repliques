import type { Metadata } from "next";
import AccueilBandeau from "@/components/AccueilBandeau";
import AccueilExtraits from "@/components/AccueilExtraits";
import AccueilLivres from "@/components/AccueilLivres";
import AccueilPersonnages from "@/components/AccueilPersonnages";

export const metadata: Metadata = {
  title: "Les Répliques de la Table Ronde | Kaamelott Répliques",
  description: "Retrouvez les répliques cultes de Kaamelott par personnage ou par livre.",
};

export default function Home() {
  return (
    <>
      <AccueilBandeau />
      <AccueilPersonnages />
      <AccueilExtraits />
      <AccueilLivres />
    </>
  );
}

