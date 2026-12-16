import PageIntrouvable from "@/components/PageIntrouvable";
import RetourCatalogue from "@/components/RetourCatalogue";

export default function PersonnageIntrouvable() {
  return <PageIntrouvable titre="Personnage introuvable" retour={<RetourCatalogue catalogue="personnage" />} />;
}
