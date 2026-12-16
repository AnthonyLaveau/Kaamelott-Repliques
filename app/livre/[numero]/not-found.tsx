import PageIntrouvable from "@/components/PageIntrouvable";
import RetourCatalogue from "@/components/RetourCatalogue";

export default function LivreIntrouvable() {
  return <PageIntrouvable titre="Livre introuvable" retour={<RetourCatalogue catalogue="livre" />} />;
}
